import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, CalendarPlus } from 'lucide-react';
import { CEREMONIES, WEDDING_INFO, getDirectCalendarLink } from '../data/weddingData';
import { ArchDivider, BotanicalCorner, MughalArchCrest } from './RoyalOrnament';

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function getCountdown(): CountdownState {
  const target = new Date(WEDDING_INFO.nikahTargetIso).getTime();
  const diff = target - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isPast: false };
}

export function HeroSection() {
  const [countdown, setCountdown] = useState<CountdownState>(() => getCountdown());
  const nikahArtwork = CEREMONIES.find((c) => c.id === 'nikah')?.imageUrl ?? CEREMONIES[0].imageUrl;
  const allEventsCalendarLink = getDirectCalendarLink();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdown());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section
      id="invitation"
      className="relative overflow-hidden px-2 pt-5 pb-14 sm:px-6 sm:pt-8 sm:pb-20"
    >
      <div className="mx-auto max-w-6xl">
        {/* Blush-Pearl Embossed Royal Cover Frame */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="stationery-card foil-sheen relative overflow-hidden border border-[#d4af37]/50 bg-[#fdfaf5]/94 px-6 py-8 sm:px-12 sm:py-11 lg:px-16 lg:py-12 backdrop-blur-[2px]"
        >
          {/* Inner double-line antique gold foil border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 sm:inset-4 border border-[#d4af37]/35"
          />

          {/* Fine-line gold & rose botanical corner engravings */}
          <BotanicalCorner
            position="top-right"
            className="absolute top-1 right-1 h-28 w-28 sm:h-40 sm:w-40 opacity-85"
          />
          <BotanicalCorner
            position="bottom-left"
            className="absolute bottom-1 left-1 h-28 w-28 sm:h-40 sm:w-40 opacity-85"
          />

          <div className="relative z-10">
            {/* Top Centered Bismillah Header */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center text-center"
            >
              <div className="relative inline-flex items-center justify-center px-7 py-2">
                <svg
                  viewBox="0 0 260 68"
                  className="pointer-events-none absolute inset-0 h-full w-full text-[#d4af37]"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M24 34C24 18 46 8 130 8C214 8 236 18 236 34C236 50 214 60 130 60C46 60 24 50 24 34Z"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeOpacity="0.6"
                  />
                  <path
                    d="M12 34L22 29L22 39L12 34Z M248 34L238 29L238 39L248 34Z"
                    fill="currentColor"
                    fillOpacity="0.65"
                  />
                </svg>
                <p
                  lang="ar"
                  dir="rtl"
                  className="font-[family-name:var(--font-arabic)] text-xl sm:text-2xl font-bold leading-relaxed gold-foil-text"
                >
                  {WEDDING_INFO.bismillahArabic}
                </p>
              </div>
              <p className="mt-1.5 font-[family-name:var(--font-serif)] text-xs sm:text-sm italic tracking-wide text-[#6e4b52]">
                {WEDDING_INFO.bismillahEnglish}
              </p>
            </motion.div>

            {/* 2-Column Hero Split (Crest & Couple Names + Arched Artwork) */}
            <div className="mt-7 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left Column: S & Z Mughal Crest + Uncropped Couple Names */}
              <div className="flex flex-col items-center text-center lg:col-span-7">
                <MughalArchCrest monogram={WEDDING_INFO.monogram} size="md" />

                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, delay: 0.2 }}
                  className="mt-5 max-w-lg font-[family-name:var(--font-serif)] text-base sm:text-lg leading-relaxed text-[#4f2630]"
                >
                  <span className="font-semibold text-[#6e1f2f]">{WEDDING_INFO.hosts}</span>{' '}
                  request the pleasure of your company on the auspicious occasion of the{' '}
                  <span className="font-medium text-[#6e1f2f]">Nikah Ceremony</span> of their
                  beloved daughter
                </motion.p>

                {/* Couple Names */}
                <div className="mt-3 flex flex-col items-center overflow-visible">
                  <motion.h1
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.85, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold italic leading-[1.25] tracking-wide text-[#6e1f2f]"
                  >
                    {WEDDING_INFO.bride.name}
                  </motion.h1>
                  <p className="mt-0.5 font-[family-name:var(--font-serif)] text-sm italic text-[#7a5058]">
                    {WEDDING_INFO.bride.parentsLabel} {WEDDING_INFO.bride.parents}
                  </p>

                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="my-1 font-[family-name:var(--font-serif)] text-2xl sm:text-3xl italic gold-foil-text"
                  >
                    &amp;
                  </motion.span>

                  <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.85, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold italic leading-[1.25] tracking-wide text-[#6e1f2f]"
                  >
                    {WEDDING_INFO.groom.name}
                  </motion.p>
                  <p className="mt-0.5 font-[family-name:var(--font-serif)] text-sm italic text-[#7a5058]">
                    {WEDDING_INFO.groom.parentsLabel} {WEDDING_INFO.groom.parents}
                  </p>
                </div>

                {/* Unboxed Dates & Venue City */}
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.55 }}
                  className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm font-medium tracking-[0.12em] text-[#6e4b52]"
                >
                  <span>{WEDDING_INFO.celebrationSpan}</span>
                  <span aria-hidden="true" className="text-[#d4af37]">
                    ·
                  </span>
                  <span>{WEDDING_INFO.city}</span>
                  <span aria-hidden="true" className="text-[#d4af37]">
                    ·
                  </span>
                  <span>Haldi · Barat · Nikah · Lunch</span>
                </motion.div>

                {/* Primary Actions */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.65 }}
                  className="mt-6 flex flex-wrap items-center justify-center gap-3"
                >
                  <motion.a
                    href={allEventsCalendarLink.href}
                    target={allEventsCalendarLink.external ? '_blank' : undefined}
                    rel={allEventsCalendarLink.external ? 'noopener noreferrer' : undefined}
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 rounded-sm border border-[#d4af37] bg-[#6e1f2f] px-6 py-3 text-sm font-medium tracking-wide text-[#fdfaf5] shadow-sm transition-colors duration-200 hover:bg-[#5a1624] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d4af37]"
                  >
                    <CalendarPlus className="h-4 w-4 shrink-0 text-[#f0d788]" aria-hidden="true" />
                    <span>Save the Date (28 Dec 2026)</span>
                  </motion.a>

                  <motion.a
                    href="#ceremonies"
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 rounded-sm border border-[#d4af37]/70 bg-[#fdfaf5] px-6 py-3 text-sm font-medium tracking-wide text-[#6e1f2f] transition-colors duration-200 hover:border-[#6e1f2f] hover:bg-[#f8ecee] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d4af37]"
                  >
                    <span>View Festivities</span>
                    <motion.span
                      animate={{ y: [0, 3, 0] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                      className="inline-flex"
                    >
                      <ArrowDown className="h-4 w-4" aria-hidden="true" />
                    </motion.span>
                  </motion.a>
                </motion.div>
              </div>

              {/* Right Column: Arched Royal Couple Artwork */}
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.95, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
              >
                <div className="relative overflow-hidden rounded-t-[180px] border-2 border-[#d4af37]/55 bg-[#f9eef0] p-2.5 shadow-[0_18px_40px_-20px_rgba(110,31,47,0.28)]">
                  <div className="relative aspect-[4/4.5] overflow-hidden rounded-t-[170px] border border-[#d4af37]/40">
                    <motion.img
                      src={nikahArtwork}
                      alt="Royal faceless illustration of Suraiya Perween and Md. Zahid Reyaz beneath floral drapes and warm lanterns"
                      referrerPolicy="no-referrer"
                      animate={{ scale: [1, 1.06, 1], y: [0, -5, 0] }}
                      transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
                      className="h-full w-full object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3a121c]/75 via-transparent to-[#f8ecee]/10"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-5 text-center text-[#fdfaf5]">
                      <p className="font-[family-name:var(--font-serif)] text-2xl font-semibold tracking-[0.22em] text-[#f5e09b]">
                        S &amp; Z
                      </p>
                      <p className="mt-0.5 text-[11px] tracking-[0.16em] uppercase text-[#fdfaf5]/95">
                        Suraiya Perween &amp; Md. Zahid Reyaz
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            <ArchDivider className="my-7 w-full" />

            {/* Full-Width 4-Column Live Countdown Strip */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.65 }}
              className="mx-auto w-full max-w-3xl text-center"
              aria-label="Countdown to Nikah on Monday, 28th December 2026"
            >
              <p className="mb-3.5 text-xs font-medium tracking-[0.2em] text-[#8a6814] uppercase">
                Countdown to the Nikah · {WEDDING_INFO.nikahDateLong}
              </p>

              {countdown.isPast ? (
                <p className="font-[family-name:var(--font-serif)] text-2xl italic text-[#6e1f2f]">
                  The blessed day has arrived — Mubarak to Suraiya &amp; Zahid!
                </p>
              ) : (
                <div className="grid grid-cols-4 divide-x divide-[#d4af37]/30 border-y border-[#d4af37]/30 py-4">
                  {[
                    { value: String(countdown.days), label: 'Days' },
                    { value: pad(countdown.hours), label: 'Hours' },
                    { value: pad(countdown.minutes), label: 'Minutes' },
                    { value: pad(countdown.seconds), label: 'Seconds' },
                  ].map((item) => (
                    <div key={item.label} className="flex flex-col items-center px-2">
                      <div className="relative h-9 sm:h-11 overflow-hidden flex items-center justify-center">
                        <AnimatePresence mode="popLayout" initial={false}>
                          <motion.span
                            key={`${item.label}-${item.value}`}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                            className="font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold tabular-nums leading-none text-[#6e1f2f]"
                          >
                            {item.value}
                          </motion.span>
                        </AnimatePresence>
                      </div>
                      <span className="mt-1.5 text-[11px] sm:text-xs tracking-[0.16em] text-[#6e4b52] uppercase">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
