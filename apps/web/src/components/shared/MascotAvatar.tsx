/**
 * Friendly placeholder avatar for /comunidad/ cards that don't have a photo.
 * Original shape (not Anthropic's or anyone else's mark) — a rounded blob with
 * a face, recolored deterministically from `seed` so each person without a
 * photo still gets a visually distinct, stable color.
 */

const PALETTE = ['#0A2FF1', '#6F8BFF', '#2D4FC9', '#5B6EF5', '#F2A65A', '#F2766E'];
/** Claude's brand orange — reserved for the "this isn't a person" AI variant. */
const CLAUDE_ORANGE = '#DA7756';

function colorForSeed(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash << 5) - hash + seed.charCodeAt(i);
    hash |= 0;
  }
  return PALETTE[Math.abs(hash) % PALETTE.length];
}

export default function MascotAvatar({
  seed,
  size = 64,
  variant = 'auto',
}: {
  seed: string;
  size?: number;
  /** 'claude' forces the Claude-orange fill instead of a hash-derived color. */
  variant?: 'auto' | 'claude';
}) {
  const fill = variant === 'claude' ? CLAUDE_ORANGE : colorForSeed(seed);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="Avatar"
    >
      <path
        d="M32 6c14 0 24 9.5 24 23 0 11-7 18-15 21-2 .7-2.5 2-1 4 2.5 3.4-.5 6-4 4.3-3-1.5-5.5-1.5-8 0-3.5 1.7-6.5-1-4-4.3 1.5-2-0-3.3-1-4-8-3-15-10-15-21C8 15.5 18 6 32 6Z"
        fill={fill}
      />
      <circle cx="23.5" cy="28" r="3.4" fill="#0b1220" />
      <circle cx="40.5" cy="28" r="3.4" fill="#0b1220" />
      <path
        d="M24 38c3 3 13 3 16 0"
        stroke="#0b1220"
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
