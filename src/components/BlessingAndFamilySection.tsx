import { motion } from 'motion/react';
import { Phone } from 'lucide-react';
import { WEDDING_INFO } from '../data/weddingData';
import { ArchDivider } from './RoyalOrnament';
import { useFloralBackgroundAssets } from './HtmlPageBackground';

const SPARKLES = [
  { top: '14%', left: '14%', size: 10, delay: '0s' },
  { top: '24%', right: '16%', size: 13, delay: '0.9s' },
  { top: '52%', left: '9%', size: 9, delay: '1.6s' },
  { top: '64%', right: '11%', size: 11, delay: '0.4s' },
  { bottom: '18%', left: '22%', size: 12, delay: '2.1s' },
  { bottom: '26%', right: '24%', size: 8, delay: '1.2s' },
];

export function BlessingAndFamilySection() {
  const floralAssets = useFloralBackgroundAssets();

  return (
    <section id="family" className="relative px-2 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
        {/* Quranic Blessing & Sunnah Nikah Dua Card */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="stationery-card relative mx-auto max-w-3xl overflow-hidden border border-[#d4af37]/55 px-7 py-10 sm:px-12 sm:py-12 text-center"
          style={{
            background: 'linear-gradient(165deg, #fffdf9 0%, #fdf7ec 52%, #faf0f1 100%)',
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 border border-[#d4af37]/35"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[17px] border border-[#d4af37]/20"
          />

          {[
            'top-4 left-4',
            'top-4 right-4 -scale-x-100',
            'bottom-4 left-4 -scale-y-100',
            'bottom-4 right-4 scale-[-1]',
          ].map((pos, idx) => (
            <svg
              key={idx}
              viewBox="0 0 40 40"
              aria-hidden="true"
              className={`pointer-events-none absolute h-8 w-8 text-[#d4af37]/70 ${pos}`}
              fill="none"
            >
              <path
                d="M2 2 H28 Q16 10 10 16 Q6 20 2 28 Z"
                stroke="currentColor"
                strokeWidth="1.2"
                fill="currentColor"
                fillOpacity="0.08"
              />
              <circle cx="9" cy="9" r="2" fill="currentColor" />
            </svg>
          ))}

          <div className="relative z-10 flex flex-col items-center">
            <p className="text-xs font-medium tracking-[0.24em] text-[#8a6814] uppercase">
              Quranic Blessing
            </p>
            <p
              lang="ar"
              dir="rtl"
              className="mt-4 font-[family-name:var(--font-arabic)] text-2xl sm:text-3xl font-bold leading-relaxed gold-foil-text"
            >
              {WEDDING_INFO.quranVerseArabic}
            </p>
            <blockquote className="mt-2 font-[family-name:var(--font-serif)] text-xl sm:text-2xl italic text-[#6e1f2f]">
              &ldquo;{WEDDING_INFO.quranVerseEnglish}&rdquo;
            </blockquote>
            <p className="mt-1.5 text-xs tracking-wide text-[#6e4b52]">
              {WEDDING_INFO.quranCitation}
            </p>

            <ArchDivider className="my-7" />

            <p className="text-xs font-medium tracking-[0.24em] text-[#8a6814] uppercase">
              Sunnah Nikah Dua
            </p>
            <p
              lang="ar"
              dir="rtl"
              className="mt-3 font-[family-name:var(--font-arabic)] text-xl sm:text-2xl leading-loose text-[#6e1f2f]"
            >
              {WEDDING_INFO.sunnahDuaArabic}
            </p>
            <p className="mt-3 font-[family-name:var(--font-serif)] text-lg sm:text-xl font-medium italic leading-relaxed text-[#6e1f2f]">
              {WEDDING_INFO.sunnahDuaTransliteration}
            </p>
            <p className="mt-2.5 max-w-xl text-xs sm:text-sm leading-relaxed text-[#6e4b52]">
              {WEDDING_INFO.sunnahDuaEnglish}
            </p>

            <div className="my-6 h-px w-20 bg-gradient-to-r from-transparent via-[#d4af37]/60 to-transparent" />
            <p className="max-w-lg font-[family-name:var(--font-serif)] text-sm sm:text-base italic leading-relaxed text-[#5c2c37]">
              {WEDDING_INFO.warmInviteLine}
            </p>
          </div>
        </motion.div>

        {/* Couple & Family Introduction */}
        <div className="mt-16 sm:mt-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7 }}
            className="text-center"
          >
            <p className="text-xs font-medium tracking-[0.22em] text-[#8a6814] uppercase">
              Two Families United in Grace
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-medium text-[#6e1f2f]">
              The Bride &amp; The Groom
            </h2>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 items-stretch gap-8 md:grid-cols-2">
            {/* Bride Card */}
            <motion.article
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="stationery-card foil-sheen flex flex-col justify-between border border-[#d4af37]/45 bg-[#fdfaf5]/95 p-8 sm:p-10 text-center transition-colors duration-300 hover:border-[#d4af37]"
            >
              <div>
                <p className="text-xs font-medium tracking-[0.2em] text-[#8a6814] uppercase">
                  The Bride · {WEDDING_INFO.bride.role}
                </p>
                <h3 className="mt-4 font-[family-name:var(--font-serif)] text-4xl sm:text-[2.65rem] font-semibold italic leading-[1.3] text-[#6e1f2f]">
                  {WEDDING_INFO.bride.name}
                </h3>
                <ArchDivider className="my-6" />
                <p className="font-[family-name:var(--font-serif)] text-base italic text-[#6e4b52]">
                  {WEDDING_INFO.bride.parentsLabel}
                </p>
                <p className="mt-1 font-[family-name:var(--font-serif)] text-2xl font-medium text-[#3a1720]">
                  {WEDDING_INFO.bride.parents}
                </p>
              </div>
              <p className="mt-6 border-t border-[#d4af37]/25 pt-5 text-sm leading-relaxed text-[#6e4b52]">
                {WEDDING_INFO.bride.address}
              </p>
            </motion.article>

            {/* Groom Card */}
            <motion.article
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="stationery-card foil-sheen flex flex-col justify-between border border-[#d4af37]/45 bg-[#fdfaf5]/95 p-8 sm:p-10 text-center transition-colors duration-300 hover:border-[#d4af37]"
            >
              <div>
                <p className="text-xs font-medium tracking-[0.2em] text-[#8a6814] uppercase">
                  The Groom · {WEDDING_INFO.groom.role}
                </p>
                <h3 className="mt-4 font-[family-name:var(--font-serif)] text-4xl sm:text-[2.65rem] font-semibold italic leading-[1.3] text-[#6e1f2f]">
                  {WEDDING_INFO.groom.name}
                </h3>
                <ArchDivider className="my-6" />
                <p className="font-[family-name:var(--font-serif)] text-base italic text-[#6e4b52]">
                  {WEDDING_INFO.groom.parentsLabel}
                </p>
                <p className="mt-1 font-[family-name:var(--font-serif)] text-2xl font-medium text-[#3a1720]">
                  {WEDDING_INFO.groom.parents}
                </p>
              </div>
              <p className="mt-6 border-t border-[#d4af37]/25 pt-5 text-sm leading-relaxed text-[#6e4b52]">
                {WEDDING_INFO.groom.address}
              </p>
            </motion.article>
          </div>

          {/* Velvet Wine Best Compliments & R.S.V.P. Card (from suraiya-weds-zahid.html) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.75, delay: 0.15 }}
            className="velvet-wine stationery-card-dark relative mt-10 overflow-hidden border border-[#d4af37]/60 px-7 py-10 sm:px-12 sm:py-12 text-center text-[#fdfaf5]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 border border-[#d4af37]/35"
            />

            {SPARKLES.map((s, idx) => (
              <svg
                key={idx}
                viewBox="0 0 20 20"
                aria-hidden="true"
                className="pointer-events-none absolute text-[#f5df98] anim-sparkle"
                style={{
                  top: s.top,
                  left: s.left,
                  right: s.right,
                  bottom: s.bottom,
                  width: s.size,
                  height: s.size,
                  animationDelay: s.delay,
                }}
                fill="currentColor"
              >
                <path d="M10 0L12.2 7.8L20 10L12.2 12.2L10 20L7.8 12.2L0 10L7.8 7.8L10 0Z" />
              </svg>
            ))}

            {floralAssets && (
              <>
                <img
                  src={floralAssets.roseClusterSharp}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-7 -left-7 w-28 sm:w-36 select-none opacity-90"
                />
                <img
                  src={floralAssets.roseClusterSharp}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-7 -bottom-7 w-28 sm:w-36 rotate-180 select-none opacity-90"
                />
              </>
            )}

            <div className="relative z-10 grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:divide-x md:divide-[#d4af37]/30">
              <div className="flex flex-col items-center px-4">
                <p className="font-[family-name:var(--font-serif)] text-xs tracking-[0.26em] text-[#f0d788]/90 uppercase">
                  With Best Compliments From
                </p>
                <h3 className="mt-3 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-medium gold-foil-text-light">
                  {WEDDING_INFO.complimentsFrom}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm tracking-wide text-[#f9ecd0]/90">
                  {WEDDING_INFO.complimentsLocation}
                </p>
                <a
                  href={WEDDING_INFO.contactPhoneHref}
                  className="mt-4 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-sm border border-[#d4af37]/60 bg-[#fdfaf5]/10 px-5 py-2 text-xs sm:text-sm font-medium tracking-wide text-[#f5df98] transition-colors hover:bg-[#fdfaf5]/20 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f0d788]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#d4af37]" aria-hidden="true" />
                  <span className="tabular-nums">Mob: {WEDDING_INFO.contactPhoneDisplay}</span>
                </a>
              </div>

              <div className="flex flex-col items-center px-4">
                <p className="font-[family-name:var(--font-serif)] text-xs tracking-[0.28em] text-[#f0d788]/90 uppercase">
                  R.S.V.P.
                </p>
                <p className="mt-3 font-[family-name:var(--font-serif)] text-2xl sm:text-3xl italic text-[#fdfaf5]">
                  {WEDDING_INFO.rsvpLabel}
                </p>
                <p className="mt-2 text-xs tracking-[0.16em] text-[#f9ecd0]/80 uppercase">
                  Hosted By {WEDDING_INFO.hosts}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
