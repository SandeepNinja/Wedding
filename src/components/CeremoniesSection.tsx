import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CalendarPlus, Check, Copy, Download, ExternalLink, MapPin } from 'lucide-react';
import {
  ALL_EVENTS_ICS_PATH,
  CEREMONIES,
  type CeremonyEvent,
  getDirectCalendarLink,
} from '../data/weddingData';
import { BotanicalCorner, CrescentLanternMotif } from './RoyalOrnament';

type FilterId = 'all' | CeremonyEvent['id'];

function CeremonyImage({ event, isDark }: { event: CeremonyEvent; isDark: boolean }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex h-full min-h-[280px] w-full flex-col items-center justify-center p-8 text-center ${
          isDark
            ? 'velvet-wine text-[#f5e09b]'
            : 'bg-gradient-to-br from-[#fdfaf5] to-[#f8ecee] text-[#6e1f2f]'
        }`}
      >
        <p className="font-[family-name:var(--font-serif)] text-2xl italic">{event.venueName}</p>
        <p className="mt-2 text-xs tracking-[0.16em] uppercase opacity-75">
          {event.dayName} · {event.dateDisplay}
        </p>
      </div>
    );
  }

  return (
    <div className="group relative h-full min-h-[300px] lg:min-h-full w-full overflow-hidden">
      <motion.img
        src={event.imageUrl}
        alt={event.imageAlt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        animate={{ scale: [1, 1.055, 1], y: [0, -4, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className={`h-full w-full object-cover ${
          event.id === 'nikah' || event.id === 'lunch' ? 'object-top' : 'object-center'
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${
          isDark
            ? 'bg-gradient-to-tr from-[#4e1220]/35 via-transparent to-[#f0d788]/15'
            : 'bg-gradient-to-tr from-[#fdfaf5]/10 via-transparent to-[#f8ecee]/25'
        }`}
      />
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t ${
          isDark ? 'from-[#3a0d18]/92 via-[#3a0d18]/48' : 'from-[#3a1720]/80 via-[#3a1720]/35'
        } to-transparent`}
      />
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-[#fdfaf5]">
        <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#f5e09b]">
          {event.timeOfDay}
        </p>
        <p className="mt-0.5 font-[family-name:var(--font-serif)] text-lg sm:text-xl">
          {event.venueName}
        </p>
      </div>
    </div>
  );
}

export function CeremoniesSection() {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [icsSaved, setIcsSaved] = useState(false);
  const allEventsCalendarLink = getDirectCalendarLink();

  const visibleCeremonies =
    activeFilter === 'all'
      ? CEREMONIES
      : CEREMONIES.filter((item) => item.id === activeFilter);

  const handleCopyAddress = async (event: CeremonyEvent) => {
    try {
      await navigator.clipboard.writeText(event.venueAddress);
      setCopiedId(event.id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === event.id ? null : current));
      }, 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section id="ceremonies" className="relative px-2 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center"
        >
          <p className="text-xs font-medium tracking-[0.22em] text-[#8a6814] uppercase">
            Wedding Programme · 26 &amp; 28 December 2026
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-5xl font-medium text-[#6e1f2f]">
            Wedding Festivities
          </h2>
          <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#6e4b52]">
            From a warm golden evening of Rasm-e-Haldi to the Arrival of Barat, sacred Nikah
            Ceremony, and celebratory Wedding Lunch in Chakradharpur.
          </p>
        </motion.div>

        {/* Dedicated Save the Date Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="stationery-card mt-10 border border-[#d4af37]/50 bg-[#fdfaf5]/95 px-6 py-7 sm:px-10 sm:py-8"
        >
          <div className="flex flex-col items-center justify-between gap-6 lg:flex-row lg:text-left text-center">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-[#8a6814] uppercase">
                Mark Your Calendar · Direct Calendar App
              </p>
              <h3 className="mt-1.5 font-[family-name:var(--font-serif)] text-2xl sm:text-3xl font-medium text-[#6e1f2f]">
                Save the Date — 28th December 2026
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-[#6e4b52]">
                Sat, 26 Dec (Rasm-e-Haldi · 5:00 PM) · Mon, 28 Dec (Barat &amp; Lunch · 1:00 PM ·
                Nikah · 2:00 PM)
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <motion.a
                href={allEventsCalendarLink.href}
                target={allEventsCalendarLink.external ? '_blank' : undefined}
                rel={allEventsCalendarLink.external ? 'noopener noreferrer' : undefined}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-sm border border-[#d4af37] bg-[#6e1f2f] px-5 py-3 text-xs sm:text-sm font-medium tracking-wide text-[#fdfaf5] transition-colors duration-200 hover:bg-[#5a1624] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37]"
              >
                <CalendarPlus className="h-4 w-4 shrink-0 text-[#f0d788]" aria-hidden="true" />
                <span>Add to Calendar</span>
              </motion.a>

              <motion.a
                href={ALL_EVENTS_ICS_PATH}
                download="Suraiya-and-Zahid-Nikah-28Dec2026.ics"
                onClick={() => {
                  setIcsSaved(true);
                  window.setTimeout(() => setIcsSaved(false), 2400);
                }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-sm border border-[#d4af37]/75 bg-[#fdfaf5] px-4 py-3 text-xs sm:text-sm font-medium tracking-wide text-[#6e1f2f] transition-colors duration-200 hover:bg-[#f8ecee] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37]"
              >
                {icsSaved ? (
                  <>
                    <Check className="h-4 w-4 shrink-0 text-[#8a6814]" aria-hidden="true" />
                    <span>Saved .ics File</span>
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4 shrink-0 text-[#8a6814]" aria-hidden="true" />
                    <span>Save .ics File</span>
                  </>
                )}
              </motion.a>
            </div>
          </div>
        </motion.div>

        {/* Interactive Filter Tabs */}
        <div className="mt-8 flex justify-center">
          <div
            role="tablist"
            aria-label="Filter wedding festivities"
            className="inline-flex flex-wrap items-center justify-center gap-1 border border-[#d4af37]/40 bg-[#fdfaf5]/92 p-1"
          >
            {[
              { id: 'all' as const, label: 'All Festivities' },
              { id: 'haldi' as const, label: 'Rasm-e-Haldi · Dec 26' },
              { id: 'nikah' as const, label: 'Barat & Nikah · Dec 28' },
              { id: 'lunch' as const, label: 'Wedding Lunch · Dec 28' },
            ].map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative px-4 py-2 text-xs font-medium tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37] ${
                    isSelected ? 'text-[#fdfaf5]' : 'text-[#6e4b52] hover:text-[#6e1f2f]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="ceremonyTabIndicator"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 bg-[#6e1f2f]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Ceremony Showcases */}
        <div className="mt-10 space-y-12 sm:space-y-16">
          <AnimatePresence mode="popLayout">
            {visibleCeremonies.map((event) => {
              const isDark = event.id === 'lunch';
              const isNikah = event.id === 'nikah';
              const isHaldi = event.id === 'haldi';

              const wrapperClass = isDark
                ? 'velvet-wine stationery-card-dark border-[#d4af37]/50 text-[#fdfaf5]'
                : isNikah
                  ? 'stationery-card border-[#d4af37]/50 bg-gradient-to-br from-[#fdfaf5] via-[#fbf2f4] to-[#fdfaf5] text-[#3a1720]'
                  : 'stationery-card border-[#d4af37]/50 bg-gradient-to-br from-[#fffdf8] via-[#fdf5e6] to-[#faf0f1] text-[#3a1720]';

              const subtleBorder = isDark ? 'border-[#f0d788]/25' : 'border-[#d4af37]/30';
              const kickerColor = isDark
                ? 'text-[#f0d788]'
                : isHaldi
                  ? 'text-[#9c6914]'
                  : 'text-[#8a6814]';
              const mutedText = isDark ? 'text-[#f9ecd0]/88' : 'text-[#6e4b52]';

              return (
                <motion.article
                  key={event.id}
                  layout
                  initial={{ opacity: 0, y: 28, scale: 0.985 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -16, scale: 0.98 }}
                  viewport={{ once: true, margin: '-70px' }}
                  transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative overflow-hidden border ${wrapperClass}`}
                >
                  {isDark && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-20 right-16 h-64 w-64 rounded-full bg-[#f0d788]/12 blur-3xl animate-candle-glow"
                    />
                  )}

                  <BotanicalCorner
                    position="top-right"
                    variant={isDark ? 'dark-gold' : 'gold'}
                    className="pointer-events-none absolute top-0 right-0 h-32 w-32 sm:h-44 sm:w-44 opacity-55"
                  />

                  <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                    <div
                      className={`lg:col-span-5 ${
                        isNikah ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <CeremonyImage event={event} isDark={isDark} />
                    </div>

                    <div
                      className={`relative z-10 flex flex-col justify-between p-6 sm:p-10 lg:col-span-7 lg:p-12 ${
                        isNikah ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div>
                        {/* Clean Unboxed Metadata Header */}
                        <div
                          className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-[0.16em] uppercase ${kickerColor}`}
                        >
                          <span>
                            {event.indexLabel}. {event.dayName}, {event.dateDisplay}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{event.timeSummary}</span>
                        </div>

                        <h3
                          className={`mt-3 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl lg:text-[2.55rem] font-medium leading-tight ${
                            isDark ? 'gold-foil-text-light' : 'text-[#6e1f2f]'
                          }`}
                        >
                          {event.title}
                        </h3>
                        <p
                          className={`mt-1.5 font-[family-name:var(--font-serif)] text-lg sm:text-xl italic ${
                            isDark ? 'text-[#f0d788]/90' : 'text-[#8a6814]'
                          }`}
                        >
                          {event.subtitle}
                        </p>

                        <p
                          className={`mt-4 max-w-2xl text-sm sm:text-[15px] leading-relaxed ${mutedText} ${
                            isDark ? 'tracking-[0.01em]' : ''
                          }`}
                        >
                          {event.themeDescription}
                        </p>

                        {/* Theme & Palette Swatches */}
                        <div className={`mt-6 border-t ${subtleBorder} pt-5`}>
                          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                              <p
                                className={`text-[11px] font-medium tracking-[0.16em] uppercase ${kickerColor}`}
                              >
                                Theme &amp; Attire
                              </p>
                              <p className={`mt-1 text-sm ${isDark ? 'text-[#fdfaf5]' : 'text-[#3a1720]'}`}>
                                {event.dressCode}
                              </p>
                            </div>
                            <div
                              className="flex items-center gap-2 shrink-0"
                              aria-label="Event colour palette"
                            >
                              {event.palette.map((swatch, idx) => (
                                <motion.div
                                  key={swatch.name}
                                  title={swatch.name}
                                  initial={{ opacity: 0, scale: 0.5 }}
                                  whileInView={{ opacity: 1, scale: 1 }}
                                  whileHover={{ scale: 1.25 }}
                                  viewport={{ once: true }}
                                  transition={{ duration: 0.35, delay: idx * 0.07 }}
                                  className="flex flex-col items-center gap-1"
                                >
                                  <span
                                    className={`h-5 w-5 rounded-full border ${
                                      isDark ? 'border-[#f0d788]/55' : 'border-[#6e1f2f]/20'
                                    }`}
                                    style={{ backgroundColor: swatch.hex }}
                                  />
                                </motion.div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Chronological Order of Events */}
                        <div className={`mt-6 border-t ${subtleBorder} pt-5`}>
                          <p
                            className={`mb-3.5 text-[11px] font-medium tracking-[0.16em] uppercase ${kickerColor}`}
                          >
                            Order of Events
                          </p>
                          <dl
                            className={`divide-y ${
                              isDark ? 'divide-[#f0d788]/20' : 'divide-[#d4af37]/25'
                            }`}
                          >
                            {event.schedule.map((item, idx) => (
                              <motion.div
                                key={`${event.id}-${item.time}-${item.label}`}
                                initial={{ opacity: 0, x: -12 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.45, delay: idx * 0.08 }}
                                className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-baseline sm:gap-6"
                              >
                                <dt
                                  className={`w-28 shrink-0 text-sm font-semibold tabular-nums ${
                                    isDark ? 'text-[#f5e09b]' : 'text-[#8a6814]'
                                  }`}
                                >
                                  {item.time}
                                </dt>
                                <dd className="flex-1 text-sm">
                                  <span
                                    className={`font-medium ${
                                      isDark ? 'text-[#fdfaf5]' : 'text-[#3a1720]'
                                    }`}
                                  >
                                    {item.label}
                                  </span>
                                  {item.note && (
                                    <span className={`ml-2 text-xs ${mutedText}`}>
                                      — {item.note}
                                    </span>
                                  )}
                                </dd>
                              </motion.div>
                            ))}
                          </dl>
                        </div>
                      </div>

                      {/* Venue Block & Direct Calendar + Maps Actions */}
                      <div className={`mt-7 border-t ${subtleBorder} pt-6`}>
                        <div className="flex items-start gap-2.5">
                          <MapPin
                            className={`mt-0.5 h-4 w-4 shrink-0 ${kickerColor}`}
                            aria-hidden="true"
                          />
                          <div>
                            <p
                              className={`font-[family-name:var(--font-serif)] text-xl font-medium ${
                                isDark ? 'text-[#fdfaf5]' : 'text-[#6e1f2f]'
                              }`}
                            >
                              {event.venueName}
                            </p>
                            <p className={`mt-0.5 text-sm leading-relaxed ${mutedText}`}>
                              {event.venueAddress}
                            </p>
                          </div>
                        </div>

                        <div className="mt-5 flex flex-wrap items-center gap-2.5">
                          {(() => {
                            const calendarLink = getDirectCalendarLink(event);
                            return (
                              <motion.a
                                href={calendarLink.href}
                                target={calendarLink.external ? '_blank' : undefined}
                                rel={calendarLink.external ? 'noopener noreferrer' : undefined}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.97 }}
                                className={`inline-flex items-center gap-2 rounded-sm px-4 py-2.5 text-xs font-medium tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37] ${
                                  isDark
                                    ? 'bg-[#d4af37] text-[#3a1720] hover:bg-[#e5c763]'
                                    : 'bg-[#6e1f2f] text-[#fdfaf5] hover:bg-[#5a1624]'
                                }`}
                              >
                                <CalendarPlus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                <span>Add to Calendar</span>
                              </motion.a>
                            );
                          })()}

                          <motion.a
                            href={event.mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.97 }}
                            className={`inline-flex items-center gap-2 rounded-sm border px-4 py-2.5 text-xs font-medium tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37] ${
                              isDark
                                ? 'border-[#f0d788]/55 text-[#fdfaf5] hover:border-[#f0d788] hover:bg-[#fdfaf5]/10'
                                : 'border-[#d4af37]/65 text-[#6e1f2f] hover:border-[#6e1f2f] hover:bg-[#f8ecee]'
                            }`}
                          >
                            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>Google Maps</span>
                          </motion.a>

                          <motion.button
                            type="button"
                            onClick={() => handleCopyAddress(event)}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.97 }}
                            className={`inline-flex items-center gap-2 rounded-sm border px-4 py-2.5 text-xs font-medium tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37] ${
                              isDark
                                ? 'border-[#f0d788]/55 text-[#fdfaf5] hover:border-[#f0d788] hover:bg-[#fdfaf5]/10'
                                : 'border-[#d4af37]/65 text-[#6e1f2f] hover:border-[#6e1f2f] hover:bg-[#f8ecee]'
                            }`}
                          >
                            {copiedId === event.id ? (
                              <>
                                <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                <span>Address Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                <span>Copy Address</span>
                              </>
                            )}
                          </motion.button>
                        </div>

                        {isNikah && <CrescentLanternMotif className="mt-6 opacity-85" />}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
