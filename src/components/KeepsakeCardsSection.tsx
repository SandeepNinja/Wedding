import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Printer, Share2 } from 'lucide-react';
import { WEDDING_INFO } from '../data/weddingData';
import {
  ArchDivider,
  BotanicalCorner,
  CrescentLanternMotif,
  MonogramSZ,
  MughalArchCrest,
} from './RoyalOrnament';

type CardKey = 'cover' | 'haldi' | 'nikah' | 'rsvp';

const CARD_TABS: { id: CardKey; label: string; caption: string }[] = [
  {
    id: 'cover',
    label: 'Velvet Wine Cover',
    caption: 'Signature velvet-wine royal cover embossed with S & Z antique gold crest',
  },
  {
    id: 'haldi',
    label: 'Rasm-e-Haldi Card',
    caption: 'Saturday, 26th December 2026 · 5:00 PM · Azad Basti, Simidiri, Chakradharpur',
  },
  {
    id: 'nikah',
    label: 'Nikah & Barat Card',
    caption: 'Monday, 28th December 2026 · Mahatma Gandhi Sabhagar, Chakradharpur',
  },
  {
    id: 'rsvp',
    label: 'Compliments & RSVP',
    caption: 'With Best Compliments From Md. Asif (Mob: 9060806781) · All Relatives & Friends',
  },
];

const SHARE_INVITE_TEXT = `Assalamu Alaikum!

Bismillahir Rahmanir Rahim
In the name of ALLAH, the Most Merciful and Beneficent.

Mrs. & Mr. Md. Asif request the pleasure of your company on the auspicious occasion of the Nikah Ceremony of their beloved daughter
Suraiya Perween (D/o Md. Asif · Azad Basti, Simidiri, Chakradharpur-833102, Jharkhand)
with
Md. Zahid Reyaz (S/o Late Md. Reyaz · Ansari Colony, Behind Bharat Bhawan, Chakradharpur-833102, Jharkhand)

• Rasm-e-Haldi: Saturday, 26th December 2026 · 5:00 PM · Azad Basti, Simidiri, Chakradharpur
• Arrival of Barat & Wedding Lunch: Monday, 28th December 2026 · 1:00 PM · Mahatma Gandhi Sabhagar (Community Hall), Opp. SERSA Stadium, Chakradharpur-833102, West Singhbhum, Jharkhand
• Nikah Ceremony: Monday, 28th December 2026 · 2:00 PM · Mahatma Gandhi Sabhagar (Community Hall), Opp. SERSA Stadium, Chakradharpur-833102

With Best Compliments From: Md. Asif (Azad Basti, CKP) · Mob: 9060806781
R.S.V.P.: All Relatives & Friends`;

export function KeepsakeCardsSection() {
  const [selectedCard, setSelectedCard] = useState<CardKey>('cover');
  const [sharedCopied, setSharedCopied] = useState(false);

  const activeMeta = CARD_TABS.find((t) => t.id === selectedCard) ?? CARD_TABS[0];
  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(SHARE_INVITE_TEXT)}`;

  const handleCopyInvite = async () => {
    try {
      await navigator.clipboard.writeText(SHARE_INVITE_TEXT);
      setSharedCopied(true);
      window.setTimeout(() => setSharedCopied(false), 2400);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section
      id="keepsake-cards"
      className="relative border-y border-[#d4af37]/30 bg-[#f8ecee]/55 px-2 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Editorial Controls & Card Suite Selector */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-medium tracking-[0.22em] text-[#8a6814] uppercase">
              Digital Stationery Suite
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-medium text-[#6e1f2f]">
              Keepsake Invitation Cards
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#6e4b52]">
              Inspect each embossed card in the wedding stationery suite — from the signature velvet
              wine cover to the Rasm-e-Haldi, Nikah Ceremony, and Best Compliments keepsake cards.
            </p>

            {/* Suite Selector List */}
            <div className="mt-8 divide-y divide-[#d4af37]/30 border-y border-[#d4af37]/30">
              {CARD_TABS.map((tab, idx) => {
                const isActive = selectedCard === tab.id;
                return (
                  <motion.button
                    key={tab.id}
                    type="button"
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.18 }}
                    onClick={() => setSelectedCard(tab.id)}
                    className={`flex w-full items-baseline justify-between gap-4 py-4 text-left transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37] ${
                      isActive ? 'text-[#6e1f2f]' : 'text-[#6e4b52] hover:text-[#6e1f2f]'
                    }`}
                  >
                    <div>
                      <span className="mr-3 font-[family-name:var(--font-serif)] text-sm tabular-nums text-[#8a6814]">
                        0{idx + 1}.
                      </span>
                      <span className="font-[family-name:var(--font-serif)] text-xl font-medium">
                        {tab.label}
                      </span>
                      <p className="mt-1 pl-7 text-xs leading-relaxed text-[#6e4b52]">
                        {tab.caption}
                      </p>
                    </div>
                    <span
                      className={`text-xs font-medium tracking-wider uppercase shrink-0 ${
                        isActive ? 'text-[#8a6814]' : 'text-transparent'
                      }`}
                    >
                      Viewing
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Utility Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <motion.a
                href={whatsappShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-sm border border-[#d4af37] bg-[#6e1f2f] px-5 py-2.5 text-xs font-medium tracking-wide text-[#fdfaf5] transition-colors duration-200 hover:bg-[#5a1624] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37]"
              >
                <Share2 className="h-3.5 w-3.5 shrink-0 text-[#f0d788]" aria-hidden="true" />
                <span>Share on WhatsApp</span>
              </motion.a>

              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleCopyInvite}
                className="inline-flex items-center gap-2 rounded-sm border border-[#d4af37]/70 bg-[#fdfaf5] px-4 py-2.5 text-xs font-medium tracking-wide text-[#6e1f2f] transition-colors duration-200 hover:bg-[#f8ecee] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37]"
              >
                {sharedCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#8a6814]" aria-hidden="true" />
                    <span>Invite Copied</span>
                  </>
                ) : (
                  <span>Copy Invite Text</span>
                )}
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-sm border border-[#d4af37]/70 bg-[#fdfaf5] px-4 py-2.5 text-xs font-medium tracking-wide text-[#6e1f2f] transition-colors duration-200 hover:bg-[#f8ecee] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37]"
              >
                <Printer className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Print</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Right 3:4 Tactile Embossed Stationery Preview */}
          <div className="flex flex-col items-center lg:col-span-7 [perspective:1200px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCard}
                initial={{ opacity: 0, rotateY: -14, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, rotateY: 0, scale: 1, y: 0 }}
                exit={{ opacity: 0, rotateY: 14, scale: 0.94, y: -12 }}
                whileHover={{ y: -6, scale: 1.015 }}
                transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-[460px]"
              >
                {selectedCard === 'cover' && (
                  <div className="velvet-wine stationery-card-dark foil-sheen relative aspect-[3/4] overflow-hidden border border-[#d4af37]/60 p-8 sm:p-10 flex flex-col items-center justify-between text-center text-[#fdfaf5]">
                    <div className="pointer-events-none absolute inset-3 border border-[#d4af37]/45" />
                    <div className="pointer-events-none absolute inset-4 border border-[#d4af37]/20" />
                    <BotanicalCorner
                      position="top-right"
                      variant="dark-gold"
                      className="absolute top-1 right-1 h-32 w-32 opacity-85"
                    />
                    <BotanicalCorner
                      position="bottom-left"
                      variant="dark-gold"
                      className="absolute bottom-1 left-1 h-32 w-32 opacity-85"
                    />

                    <p className="relative z-10 mt-2 font-[family-name:var(--font-serif)] text-xs tracking-[0.28em] text-[#f2db94]/90 uppercase">
                      Nikah Invitation
                    </p>

                    <div className="relative z-10 my-auto">
                      <MughalArchCrest monogram="S & Z" size="md" dark animate={false} />
                      <h3 className="mt-4 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold leading-[1.3] gold-foil-text-light">
                        Suraiya &amp; Zahid
                      </h3>
                      <p className="mt-1.5 font-[family-name:var(--font-serif)] text-xs italic text-[#f9ecd0]/85">
                        &ldquo;{WEDDING_INFO.quranVerseEnglish}&rdquo;
                      </p>
                    </div>

                    <div className="relative z-10 pb-2 text-xs font-medium tracking-[0.22em] text-[#f0d788]">
                      28 · 12 · 2026
                    </div>
                  </div>
                )}

                {selectedCard === 'haldi' && (
                  <div className="stationery-card foil-sheen relative aspect-[3/4] overflow-hidden border border-[#d4af37]/55 bg-gradient-to-b from-[#fffdf8] via-[#fdf5e6] to-[#faf0f1] p-8 sm:p-10 flex flex-col items-center justify-between text-center">
                    <div className="pointer-events-none absolute inset-3 border border-[#d4af37]/40" />
                    <BotanicalCorner
                      position="top-right"
                      className="absolute top-1 right-1 h-32 w-32 opacity-80"
                    />
                    <BotanicalCorner
                      position="bottom-left"
                      className="absolute bottom-1 left-1 h-32 w-32 opacity-80"
                    />

                    <div className="relative z-10 pt-2">
                      <p className="text-[11px] font-medium tracking-[0.24em] text-[#9c6914] uppercase">
                        Rasm-e-Haldi
                      </p>
                      <div className="mt-2">
                        <MonogramSZ size="sm" />
                      </div>
                    </div>

                    <div className="relative z-10 my-auto px-2">
                      <p className="font-[family-name:var(--font-serif)] text-base italic text-[#6e4b52]">
                        {WEDDING_INFO.hosts} warmly invite you to the joyful Rasm-e-Haldi of
                      </p>
                      <h3 className="mt-3 font-[family-name:var(--font-serif)] text-4xl font-semibold italic leading-[1.3] text-[#6e1f2f]">
                        {WEDDING_INFO.bride.name}
                      </h3>
                      <ArchDivider className="my-5" />
                      <p className="font-[family-name:var(--font-serif)] text-xl font-semibold text-[#3a1720]">
                        Saturday, 26th December 2026
                      </p>
                      <p className="mt-1 text-sm font-medium text-[#9c6914]">5:00 PM Onwards</p>
                      <p className="mt-4 text-xs leading-relaxed text-[#6e4b52]">
                        Azad Basti, Simidiri
                        <br />
                        Chakradharpur-833102, Jharkhand
                      </p>
                    </div>

                    <p className="relative z-10 pb-2 text-[11px] tracking-[0.16em] text-[#8a6814] uppercase">
                      Warm Blessings · Fragrant Haldi &amp; Golden Glow
                    </p>
                  </div>
                )}

                {selectedCard === 'nikah' && (
                  <div className="stationery-card foil-sheen relative aspect-[3/4] overflow-hidden border border-[#d4af37]/55 bg-gradient-to-b from-[#fdfaf5] via-[#fbf2f4] to-[#fdfaf5] p-7 sm:p-9 flex flex-col items-center justify-between text-center">
                    <div className="pointer-events-none absolute inset-3 border border-[#d4af37]/40" />
                    <BotanicalCorner
                      position="top-right"
                      className="absolute top-1 right-1 h-28 w-28 opacity-80"
                    />
                    <BotanicalCorner
                      position="bottom-left"
                      className="absolute bottom-1 left-1 h-28 w-28 opacity-80"
                    />

                    <div className="relative z-10 pt-1">
                      <MughalArchCrest monogram="S & Z" size="sm" animate={false} />
                      <p className="mt-2 text-xs font-semibold tracking-[0.28em] text-[#8a6814] uppercase">
                        Nikah Ceremony
                      </p>
                    </div>

                    <div className="relative z-10 my-auto px-2">
                      <p className="font-[family-name:var(--font-serif)] text-sm sm:text-base italic leading-relaxed text-[#5c323b]">
                        {WEDDING_INFO.hosts} request the pleasure of your company on the auspicious
                        occasion of the Nikah Ceremony of
                      </p>
                      <h3 className="mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-[2.1rem] font-semibold italic leading-[1.28] text-[#6e1f2f]">
                        {WEDDING_INFO.bride.name}
                      </h3>
                      <p className="font-[family-name:var(--font-serif)] text-sm italic text-[#8a6814]">
                        with
                      </p>
                      <p className="font-[family-name:var(--font-serif)] text-3xl sm:text-[2.1rem] font-semibold italic leading-[1.28] text-[#6e1f2f]">
                        {WEDDING_INFO.groom.name}
                      </p>

                      <p className="mt-3 font-[family-name:var(--font-serif)] text-lg font-semibold text-[#3a1720]">
                        Monday, 28th December 2026
                      </p>
                      <p className="mt-1 text-[11px] leading-relaxed text-[#6e4b52] tabular-nums">
                        Arrival of Barat 1:00 PM · Wedding Lunch 1:00 PM · Nikah 2:00 PM
                      </p>
                      <p className="mt-2.5 text-xs font-medium text-[#4f2630]">
                        Mahatma Gandhi Sabhagar (Community Hall), Opp. SERSA Stadium, Chakradharpur
                      </p>
                    </div>

                    <CrescentLanternMotif className="relative z-10 max-w-[260px]" />
                  </div>
                )}

                {selectedCard === 'rsvp' && (
                  <div className="velvet-wine stationery-card-dark foil-sheen relative aspect-[3/4] overflow-hidden border border-[#d4af37]/55 p-8 sm:p-10 flex flex-col items-center justify-between text-center text-[#fdfaf5]">
                    <div className="pointer-events-none absolute inset-3 border border-[#d4af37]/40" />
                    <div className="pointer-events-none absolute inset-4 border border-[#d4af37]/18" />
                    <BotanicalCorner
                      position="top-right"
                      variant="dark-gold"
                      className="absolute top-1 right-1 h-32 w-32 opacity-80"
                    />
                    <BotanicalCorner
                      position="bottom-left"
                      variant="dark-gold"
                      className="absolute bottom-1 left-1 h-32 w-32 opacity-80"
                    />

                    <div className="relative z-10 pt-2">
                      <p className="text-xs font-medium tracking-[0.26em] text-[#f0d788] uppercase">
                        With Best Compliments From
                      </p>
                    </div>

                    <div className="relative z-10 my-auto px-2">
                      <h3 className="font-[family-name:var(--font-serif)] text-4xl font-semibold leading-[1.28] gold-foil-text-light">
                        {WEDDING_INFO.complimentsFrom}
                      </h3>
                      <p className="mt-2 text-sm text-[#f9ecd0]/90">
                        {WEDDING_INFO.complimentsLocation}
                      </p>
                      <p className="mt-2 text-sm font-medium tracking-wider text-[#f5df98] tabular-nums">
                        Mob: {WEDDING_INFO.contactPhoneDisplay}
                      </p>

                      <ArchDivider dark className="my-6" />

                      <p className="text-xs font-medium tracking-[0.28em] text-[#f0d788] uppercase">
                        R.S.V.P.
                      </p>
                      <p className="mt-2 font-[family-name:var(--font-serif)] text-2xl italic text-[#fdfaf5]">
                        {WEDDING_INFO.rsvpLabel}
                      </p>
                    </div>

                    <p className="relative z-10 pb-2 text-[11px] tracking-[0.18em] text-[#f0d788]/85 uppercase">
                      {WEDDING_INFO.closingFamily} · Chakradharpur
                    </p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
            <p className="mt-4 text-center font-[family-name:var(--font-serif)] text-sm italic text-[#6e4b52]">
              {activeMeta.label} — {activeMeta.caption}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
