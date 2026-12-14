import { motion } from 'motion/react';

interface BotanicalCornerProps {
  position: 'top-right' | 'bottom-left' | 'top-left' | 'bottom-right';
  variant?: 'gold' | 'dark-gold';
  className?: string;
}

/**
 * Fine-line botanical rose & floral engraving stamped in antique gold and blush-rose filigree.
 */
export function BotanicalCorner({
  position,
  variant = 'gold',
  className = '',
}: BotanicalCornerProps) {
  const transforms: Record<BotanicalCornerProps['position'], string> = {
    'top-right': 'scale(1, 1)',
    'top-left': 'scale(-1, 1)',
    'bottom-left': 'scale(-1, -1)',
    'bottom-right': 'scale(1, -1)',
  };

  const strokePrimary = variant === 'dark-gold' ? '#f0d788' : '#c69b27';
  const strokeSecondary = variant === 'dark-gold' ? '#d4af37' : '#d4a3b0';
  const debossStroke = variant === 'dark-gold' ? 'rgba(0,0,0,0.45)' : 'rgba(110,31,47,0.12)';

  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      aria-hidden="true"
      style={{ transform: transforms[position] }}
      className={`pointer-events-none select-none ${className}`}
    >
      <g transform="translate(2, 3)" stroke={debossStroke} strokeWidth="1.2" strokeLinecap="round">
        <path d="M210 10 C175 18, 148 45, 128 84 C112 114, 92 146, 52 174" />
        <path d="M188 22 C164 44, 152 72, 150 104" />
        <circle cx="164" cy="54" r="18" />
        <circle cx="122" cy="96" r="13" />
      </g>

      <g stroke={strokePrimary} strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M212 8 C176 18, 149 46, 128 86 C111 118, 88 150, 44 178"
          strokeWidth="1.2"
          opacity="0.9"
        />
        <path
          d="M204 20 C186 48, 178 82, 176 122 C175 144, 166 168, 148 188"
          strokeWidth="0.95"
          opacity="0.65"
        />
        <path
          d="M192 16 C158 14, 124 22, 92 42 C72 54, 52 70, 34 86"
          strokeWidth="0.95"
          opacity="0.6"
        />

        <g transform="translate(164, 54)">
          <path
            d="M0 -18 C11 -18, 19 -9, 17 2 C15 13, 5 19, -5 17 C-15 15, -20 5, -17 -5 C-14 -14, -7 -18, 0 -18 Z"
            strokeWidth="1.1"
          />
          <path
            d="M0 -11 C7 -11, 12 -5, 10 2 C8 8, 2 11, -4 9 C-10 7, -12 1, -10 -4 C-8 -9, -4 -11, 0 -11 Z"
            strokeWidth="0.95"
          />
          <path
            d="M0 -5 C4 -5, 6 -2, 5 1 C4 4, 0 5, -2 4 C-5 3, -5 -1, -3 -3 C-2 -4, -1 -5, 0 -5 Z"
            strokeWidth="0.85"
          />
          <path d="M-15 -10 C-22 -14, -26 -10, -24 -3 C-22 2, -17 4, -13 2" strokeWidth="0.85" />
          <path d="M14 10 C21 12, 24 7, 21 1 C19 -3, 15 -4, 12 -2" strokeWidth="0.85" />
        </g>

        <g transform="translate(120, 96) rotate(-28)">
          <path
            d="M0 -12 C8 -12, 13 -5, 11 3 C9 10, 2 13, -5 10 C-11 7, -13 -1, -9 -7 C-7 -10, -3 -12, 0 -12 Z"
            strokeWidth="1"
          />
          <path
            d="M0 -6 C4 -6, 6 -2, 5 2 C4 5, 0 6, -3 4 C-6 2, -6 -2, -3 -5"
            strokeWidth="0.85"
          />
        </g>

        <path d="M142 66 C128 58, 118 46, 122 36 C133 38, 144 48, 142 66 Z" strokeWidth="0.95" />
        <path d="M134 78 C148 82, 160 92, 158 103 C146 101, 135 92, 134 78 Z" strokeWidth="0.95" />
        <path d="M98 122 C84 116, 74 106, 76 96 C88 98, 98 108, 98 122 Z" strokeWidth="0.9" />
        <path d="M88 134 C102 138, 112 148, 108 158 C96 156, 87 146, 88 134 Z" strokeWidth="0.9" />
        <path d="M174 96 C186 92, 196 86, 202 94 C196 104, 184 106, 174 96 Z" strokeWidth="0.85" />
      </g>

      <g stroke={strokeSecondary} strokeWidth="0.85" strokeLinecap="round" opacity="0.72">
        <path d="M168 24 C150 26, 136 34, 126 46" />
        <path d="M110 108 C94 122, 82 140, 74 162" />
        <path d="M180 124 C168 136, 156 144, 142 150" />
        <circle cx="94" cy="40" r="2.2" fill={strokeSecondary} />
        <circle cx="66" cy="60" r="1.8" fill={strokeSecondary} />
        <circle cx="152" cy="178" r="2" fill={strokeSecondary} />
        <circle cx="52" cy="168" r="2" fill={strokePrimary} />
      </g>
    </svg>
  );
}

interface MonogramSZProps {
  size?: 'xl' | 'lg' | 'md' | 'sm';
  dark?: boolean;
  className?: string;
}

/**
 * Royal engraved "S & Z" monogram for Suraiya & Zahid combining Cinzel Decorative initials
 * with a flowing calligraphic gold ampersand.
 */
export function MonogramSZ({ size = 'lg', dark = false, className = '' }: MonogramSZProps) {
  const initialClasses: Record<NonNullable<MonogramSZProps['size']>, string> = {
    xl: 'text-4xl sm:text-5xl',
    lg: 'text-4xl sm:text-[2.85rem]',
    md: 'text-3xl sm:text-[2.15rem]',
    sm: 'text-xl sm:text-2xl',
  };

  const ampClasses: Record<NonNullable<MonogramSZProps['size']>, string> = {
    xl: 'text-4xl sm:text-5xl',
    lg: 'text-3xl sm:text-4xl',
    md: 'text-2xl sm:text-3xl',
    sm: 'text-xl sm:text-2xl',
  };

  const foilClass = dark ? 'gold-foil-text-light' : 'gold-foil-text';

  return (
    <span
      aria-label="S and Z"
      className={`inline-flex items-baseline justify-center gap-1.5 leading-none select-none ${className}`}
    >
      <span
        className={`font-[family-name:var(--font-monogram)] font-bold tracking-[0.04em] ${initialClasses[size]} ${foilClass}`}
      >
        S
      </span>
      <span
        className={`font-[family-name:var(--font-script)] font-normal ${ampClasses[size]} ${
          dark ? 'text-[#f0d788]' : 'text-[#d4af37]'
        }`}
      >
        &amp;
      </span>
      <span
        className={`font-[family-name:var(--font-monogram)] font-bold tracking-[0.04em] ${initialClasses[size]} ${foilClass}`}
      >
        Z
      </span>
    </span>
  );
}

interface MughalArchCrestProps {
  monogram?: string;
  size?: 'lg' | 'md' | 'sm';
  dark?: boolean;
  animate?: boolean;
}

/**
 * Ornate embossed antique-gold scalloped Mughal Islamic arch crest enclosing "S & Z".
 */
export function MughalArchCrest({
  size = 'lg',
  dark = false,
  animate = true,
}: MughalArchCrestProps) {
  const dimensions =
    size === 'lg'
      ? 'w-52 h-64 sm:w-56 sm:h-72'
      : size === 'md'
        ? 'w-44 h-56'
        : 'w-28 h-36';

  const strokeOuter = dark ? '#f0d788' : '#c69b27';
  const strokeInner = dark ? '#d4af37' : '#e0c26c';
  const bgFill = dark ? 'rgba(85, 20, 34, 0.58)' : 'rgba(253, 250, 245, 0.9)';

  return (
    <motion.div
      initial={animate ? { opacity: 0, scale: 0.9 } : false}
      animate={animate ? { opacity: 1, scale: 1 } : undefined}
      whileHover={{ scale: 1.035 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className={`relative mx-auto flex items-center justify-center ${
        animate ? 'animate-royal-float' : ''
      } ${dimensions}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-4 rounded-full blur-2xl ${
          dark ? 'bg-[#f0d788]/20 animate-candle-glow' : 'bg-[#f5cfd7]/45 animate-candle-glow'
        }`}
      />

      <svg
        viewBox="0 0 240 300"
        fill="none"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full drop-shadow-[0_6px_18px_rgba(110,31,47,0.18)]"
      >
        <defs>
          <linearGradient id={`archGold-${size}-${dark ? 'd' : 'l'}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={dark ? '#f9ebba' : '#9e7b1b'} />
            <stop offset="45%" stopColor={dark ? '#d4af37' : '#d4af37'} />
            <stop offset="75%" stopColor={dark ? '#fff2c6' : '#f0d788'} />
            <stop offset="100%" stopColor={dark ? '#c69b27' : '#997415'} />
          </linearGradient>
        </defs>

        <motion.path
          d="M120 12 L125 22 L120 30 L115 22 Z"
          stroke={`url(#archGold-${size}-${dark ? 'd' : 'l'})`}
          strokeWidth="1.2"
          fill={dark ? 'rgba(240,215,136,0.22)' : 'rgba(212,175,55,0.18)'}
          initial={animate ? { opacity: 0, scale: 0.5 } : false}
          animate={animate ? { opacity: 1, scale: 1 } : undefined}
          transition={{ duration: 0.8, delay: 0.45 }}
        />
        <circle cx="120" cy="8" r="2.2" fill={strokeOuter} />

        <motion.path
          d="M120 30
             C128 44, 144 46, 152 58
             C168 62, 178 74, 182 90
             C196 100, 204 116, 204 136
             L204 252
             C204 268, 192 278, 176 278
             L64 278
             C48 278, 36 268, 36 252
             L36 136
             C36 116, 44 100, 58 90
             C62 74, 72 62, 88 58
             C96 46, 112 44, 120 30 Z"
          fill={bgFill}
          stroke={`url(#archGold-${size}-${dark ? 'd' : 'l'})`}
          strokeWidth="1.8"
          initial={animate ? { pathLength: 0 } : false}
          animate={animate ? { pathLength: 1 } : undefined}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        />

        <motion.path
          d="M120 42
             C127 54, 141 56, 148 67
             C162 71, 171 82, 175 96
             C186 105, 193 119, 193 137
             L193 248
             C193 260, 184 268, 172 268
             L68 268
             C56 268, 47 260, 47 248
             L47 137
             C47 119, 54 105, 65 96
             C69 82, 78 71, 92 67
             C99 56, 113 54, 120 42 Z"
          stroke={strokeInner}
          strokeWidth="0.9"
          opacity="0.85"
          initial={animate ? { pathLength: 0, opacity: 0 } : false}
          animate={animate ? { pathLength: 1, opacity: 0.85 } : undefined}
          transition={{ duration: 1.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
        />

        <g stroke={strokeOuter} strokeWidth="0.9" opacity="0.8">
          <path d="M120 64 L123 70 L129 73 L123 76 L120 82 L117 76 L111 73 L117 70 Z" />
          <path d="M90 250 H150" strokeWidth="0.7" opacity="0.65" />
          <circle cx="120" cy="250" r="2.2" fill={strokeOuter} />
          <circle cx="84" cy="250" r="1.3" fill={strokeInner} />
          <circle cx="156" cy="250" r="1.3" fill={strokeInner} />
        </g>

        <path
          d="M28 168 C20 160, 20 144, 30 138 M28 168 C22 178, 24 190, 34 196"
          stroke={strokeInner}
          strokeWidth="0.9"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          d="M212 168 C220 160, 220 144, 210 138 M212 168 C218 178, 216 190, 206 196"
          stroke={strokeInner}
          strokeWidth="0.9"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>

      <motion.div
        initial={animate ? { opacity: 0, scale: 0.88 } : false}
        animate={animate ? { opacity: 1, scale: 1 } : undefined}
        transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex flex-col items-center justify-center pt-5 text-center"
      >
        <MonogramSZ size={size} dark={dark} />
        {size !== 'sm' && (
          <span
            className={`mt-2.5 font-[family-name:var(--font-serif)] text-[10px] font-semibold tracking-[0.22em] uppercase ${
              dark ? 'text-[#f0d788]/90' : 'text-[#6e1f2f]'
            }`}
          >
            2026 · Chakradharpur
          </span>
        )}
      </motion.div>
    </motion.div>
  );
}

/**
 * Hairline architectural divider with diamond center ornament.
 */
export function ArchDivider({ dark = false, className = '' }: { dark?: boolean; className?: string }) {
  const color = dark ? 'rgba(240, 215, 136, 0.48)' : 'rgba(212, 175, 55, 0.55)';
  const accent = dark ? '#f0d788' : '#d4af37';

  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0.6 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      className={`flex items-center justify-center gap-4 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-16 sm:w-24" style={{ background: `linear-gradient(to right, transparent, ${color})` }} />
      <svg width="20" height="12" viewBox="0 0 20 12" fill="none">
        <path d="M10 1 L15 6 L10 11 L5 6 Z" stroke={accent} strokeWidth="1" />
        <circle cx="1.5" cy="6" r="1.2" fill={accent} opacity="0.7" />
        <circle cx="18.5" cy="6" r="1.2" fill={accent} opacity="0.7" />
      </svg>
      <span className="h-px w-16 sm:w-24" style={{ background: `linear-gradient(to left, transparent, ${color})` }} />
    </motion.div>
  );
}

/**
 * Subtle Islamic Crescent, Star & Lantern ornamental divider for the Nikah card.
 */
export function CrescentLanternMotif({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 56"
      fill="none"
      aria-hidden="true"
      className={`mx-auto w-full max-w-sm ${className}`}
    >
      <motion.g
        transform="translate(52, 4)"
        stroke="#c69b27"
        strokeWidth="1"
        animate={{ y: [0, -2.5, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <line x1="8" y1="0" x2="8" y2="6" />
        <path d="M4 9 C4 6.5, 12 6.5, 12 9 L14 14 L11 22 L5 22 L2 14 Z" fill="rgba(245,224,155,0.28)" />
        <circle cx="8" cy="14" r="1.8" fill="#d4af37" />
        <line x1="8" y1="22" x2="8" y2="26" />
      </motion.g>

      <motion.g
        transform="translate(292, 4)"
        stroke="#c69b27"
        strokeWidth="1"
        animate={{ y: [0, -2.5, 0] }}
        transition={{ duration: 4.2, delay: 1.1, repeat: Infinity, ease: 'easeInOut' }}
      >
        <line x1="8" y1="0" x2="8" y2="6" />
        <path d="M4 9 C4 6.5, 12 6.5, 12 9 L14 14 L11 22 L5 22 L2 14 Z" fill="rgba(245,224,155,0.28)" />
        <circle cx="8" cy="14" r="1.8" fill="#d4af37" />
        <line x1="8" y1="22" x2="8" y2="26" />
      </motion.g>

      <path
        d="M174 16 C174 10, 179 6, 185 7 C180 10, 180 20, 185 23 C179 24, 174 21, 174 16 Z"
        fill="#d4af37"
        opacity="0.9"
      />
      <path
        d="M191 12 L192.4 14.8 L195.2 16 L192.4 17.2 L191 20 L189.6 17.2 L186.8 16 L189.6 14.8 Z"
        fill="#d4af37"
      />
      <line x1="92" y1="38" x2="268" y2="38" stroke="#d4af37" strokeWidth="0.9" opacity="0.55" />
      <circle cx="180" cy="38" r="2.2" fill="#6e1f2f" opacity="0.7" />
    </svg>
  );
}
