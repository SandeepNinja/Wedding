import { motion, useScroll, useSpring } from 'motion/react';
import { VolumeX } from 'lucide-react';
import { MonogramSZ } from './RoyalOrnament';

interface HeaderProps {
  audioPlaying: boolean;
  onToggleAudio: () => void;
}

export function Header({ audioPlaying, onToggleAudio }: HeaderProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-40 border-b border-[#d4af37]/30 bg-[#fdfaf5]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <motion.a
          href="#invitation"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d4af37]"
        >
          <MonogramSZ size="sm" />
        </motion.a>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#6e4b52]"
        >
          {[
            { href: '#invitation', label: 'Invitation' },
            { href: '#family', label: 'Families' },
            { href: '#ceremonies', label: 'Festivities' },
            { href: '#keepsake-cards', label: 'Keepsake Cards' },
            { href: '#venues', label: 'Venue & RSVP' },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 transition-colors hover:text-[#6e1f2f] whitespace-nowrap shrink-0 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-center after:scale-x-0 after:bg-[#d4af37] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action — Wedding Nasheed Audio Toggle */}
        <div className="flex items-center shrink-0">
          <motion.button
            type="button"
            onClick={onToggleAudio}
            aria-pressed={audioPlaying}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className={`inline-flex items-center gap-2.5 rounded-sm border px-4 py-2 text-xs font-medium tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af37] ${
              audioPlaying
                ? 'border-[#d4af37] bg-[#6e1f2f] text-[#fdfaf5] hover:bg-[#5a1624]'
                : 'border-[#d4af37]/70 bg-[#fdfaf5] text-[#6e1f2f] hover:border-[#6e1f2f] hover:bg-[#f8ecee]'
            }`}
          >
            {audioPlaying ? (
              <span
                className="flex h-3.5 items-end gap-[2px] shrink-0"
                aria-hidden="true"
              >
                <span className="h-3.5 w-[2px] origin-bottom bg-[#f5e09b] animate-eq-1" />
                <span className="h-3.5 w-[2px] origin-bottom bg-[#f5e09b] animate-eq-2" />
                <span className="h-3.5 w-[2px] origin-bottom bg-[#f5e09b] animate-eq-3" />
              </span>
            ) : (
              <VolumeX className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            )}
            <span>{audioPlaying ? 'Mute Music' : 'Unmute Music'}</span>
          </motion.button>
        </div>
      </div>

      {/* Shimmering scroll-linked antique gold reading progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[2px] origin-left bg-gradient-to-r from-[#6e1f2f] via-[#d4af37] to-[#f0d788]"
      />
    </header>
  );
}
