import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, ExternalLink, MapPin, Phone } from 'lucide-react';
import { CEREMONIES, WEDDING_INFO } from '../data/weddingData';
import { ArchDivider, MonogramSZ } from './RoyalOrnament';

export function VenuesFooterSection() {
  const [copiedVenue, setCopiedVenue] = useState<string | null>(null);

  const haldiEvent = CEREMONIES.find((c) => c.id === 'haldi') ?? CEREMONIES[0];
  const nikahEvent = CEREMONIES.find((c) => c.id === 'nikah') ?? CEREMONIES[1];

  const handleCopy = async (id: string, address: string) => {
    try {
      await navigator.clipboard.writeText(address);
      setCopiedVenue(id);
      window.setTimeout(() => {
        setCopiedVenue((prev) => (prev === id ? null : prev));
      }, 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <>
      {/* Chakradharpur Venues & Contact Directory */}
      <section id="venues" className="relative px-2 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7 }}
            className="text-center"
          >
            <p className="text-xs font-medium tracking-[0.22em] text-[#8a6814] uppercase">
              Celebration Venues · {WEDDING_INFO.city}
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-medium text-[#6e1f2f]">
              Location &amp; Directions
            </h2>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
            {/* Main Nikah & Wedding Lunch Venue */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="stationery-card flex flex-col justify-between border border-[#d4af37]/50 bg-[#fdfaf5]/95 p-7 transition-colors duration-300 hover:border-[#d4af37]"
            >
              <div>
                <p className="text-xs font-medium tracking-[0.16em] text-[#8a6814] uppercase">
                  Monday, 28th December 2026
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-serif)] text-2xl font-medium text-[#6e1f2f]">
                  Nikah, Barat &amp; Lunch
                </h3>
                <div className="mt-4 flex items-start gap-2 text-sm text-[#4f2630]">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-[#3a1720]">{nikahEvent.venueName}</p>
                    <p className="mt-1 leading-relaxed text-[#6e4b52]">
                      Opp. SERSA Stadium, Chakradharpur-833102, West Singhbhum, Jharkhand
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#d4af37]/25 pt-5">
                <motion.a
                  href={nikahEvent.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-1.5 rounded-sm bg-[#6e1f2f] px-3.5 py-2 text-xs font-medium text-[#fdfaf5] transition-colors hover:bg-[#5a1624] whitespace-nowrap shrink-0"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-[#f0d788]" aria-hidden="true" />
                  <span>Get Directions</span>
                </motion.a>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleCopy('nikah', nikahEvent.venueAddress)}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[#d4af37]/65 px-3.5 py-2 text-xs font-medium text-[#6e1f2f] transition-colors hover:bg-[#f8ecee] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedVenue === 'nikah' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#8a6814]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#8a6814]" aria-hidden="true" />
                      <span>Copy Address</span>
                    </>
                  )}
                </motion.button>
              </div>
            </motion.div>

            {/* Rasm-e-Haldi Venue */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="stationery-card flex flex-col justify-between border border-[#d4af37]/50 bg-[#fdfaf5]/95 p-7 transition-colors duration-300 hover:border-[#d4af37]"
            >
              <div>
                <p className="text-xs font-medium tracking-[0.16em] text-[#8a6814] uppercase">
                  Saturday, 26th December 2026
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-serif)] text-2xl font-medium text-[#6e1f2f]">
                  Rasm-e-Haldi
                </h3>
                <div className="mt-4 flex items-start gap-2 text-sm text-[#4f2630]">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-[#3a1720]">{haldiEvent.venueName}</p>
                    <p className="mt-1 leading-relaxed text-[#6e4b52]">
                      Azad Basti, Simidiri, Chakradharpur-833102, Jharkhand
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#d4af37]/25 pt-5">
                <motion.a
                  href={haldiEvent.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-1.5 rounded-sm bg-[#6e1f2f] px-3.5 py-2 text-xs font-medium text-[#fdfaf5] transition-colors hover:bg-[#5a1624] whitespace-nowrap shrink-0"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-[#f0d788]" aria-hidden="true" />
                  <span>Google Maps</span>
                </motion.a>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleCopy('haldi', haldiEvent.venueAddress)}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[#d4af37]/65 px-3.5 py-2 text-xs font-medium text-[#6e1f2f] transition-colors hover:bg-[#f8ecee] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedVenue === 'haldi' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#8a6814]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#8a6814]" aria-hidden="true" />
                      <span>Copy Address</span>
                    </>
                  )}
                </motion.button>
              </div>
            </motion.div>

            {/* Family Contact & R.S.V.P. */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="velvet-wine stationery-card-dark flex flex-col justify-between border border-[#d4af37]/55 p-7 text-[#fdfaf5]"
            >
              <div>
                <p className="text-xs font-medium tracking-[0.16em] text-[#f0d788] uppercase">
                  Family Contact &amp; R.S.V.P.
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-serif)] text-2xl font-medium gold-foil-text-light">
                  {WEDDING_INFO.complimentsFrom}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#f9ecd0]/90">
                  {WEDDING_INFO.complimentsLocation} · {WEDDING_INFO.city}
                </p>
                <p className="mt-2 text-xs tracking-wide text-[#f0d788]/85">
                  R.S.V.P.: {WEDDING_INFO.rsvpLabel}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#d4af37]/30 pt-5">
                <motion.a
                  href={WEDDING_INFO.contactPhoneHref}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-1.5 rounded-sm bg-[#d4af37] px-3.5 py-2 text-xs font-medium text-[#3a1720] transition-colors hover:bg-[#e5c763] whitespace-nowrap shrink-0 tabular-nums"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Call {WEDDING_INFO.contactPhoneDisplay}</span>
                </motion.a>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleCopy('phone', WEDDING_INFO.contactPhoneDisplay)}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[#f0d788]/55 px-3.5 py-2 text-xs font-medium text-[#fdfaf5] transition-colors hover:bg-[#fdfaf5]/12 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedVenue === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#f0d788]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#f0d788]" aria-hidden="true" />
                      <span>Copy Number</span>
                    </>
                  )}
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Closing Dua & Royal Monogram Footer */}
      <footer className="border-t border-[#d4af37]/30 bg-[#fdfaf5]/90 px-4 py-14 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.8 }}
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          <motion.div
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <MonogramSZ size="xl" />
          </motion.div>
          <p className="mt-4 font-[family-name:var(--font-serif)] text-xl sm:text-2xl italic text-[#6e1f2f]">
            {WEDDING_INFO.closingNote}
          </p>
          <ArchDivider className="my-6" />
          <p className="font-[family-name:var(--font-serif)] text-lg font-medium tracking-wide text-[#8a6814]">
            {WEDDING_INFO.closingFamily}
          </p>
          <p className="mt-2 text-xs tracking-[0.16em] text-[#6e4b52] uppercase">
            Suraiya Perween · Md. Zahid Reyaz · 28 December 2026 · {WEDDING_INFO.city}
          </p>
        </motion.div>
      </footer>
    </>
  );
}
