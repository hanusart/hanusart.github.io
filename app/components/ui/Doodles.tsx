// Hand-drawn accents used across the page. Decorative only.

type P = { className?: string };

export function Squiggle({ className = "" }: P) {
  return (
    <svg viewBox="0 0 120 24" fill="none" aria-hidden className={className}>
      <path
        d="M2 14c10-10 18-10 26 0s16 10 26 0 18-10 26 0 16 10 26 0 10-6 12-4"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Sparkle({ className = "" }: P) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path
        d="M12 0c1 6.5 5.5 11 12 12-6.5 1-11 5.5-12 12-1-6.5-5.5-11-12-12C6.5 11 11 6.5 12 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Flower({ className = "" }: P) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={className}>
      <g fill="currentColor">
        <circle cx="32" cy="14" r="12" />
        <circle cx="50" cy="32" r="12" />
        <circle cx="32" cy="50" r="12" />
        <circle cx="14" cy="32" r="12" />
      </g>
      <circle cx="32" cy="32" r="9" fill="#FFC94D" />
    </svg>
  );
}

export function Arrow({ className = "" }: P) {
  return (
    <svg viewBox="0 0 80 60" fill="none" aria-hidden className={className}>
      <path
        d="M76 6C52 4 22 14 12 48"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeDasharray="2 7"
      />
      <path d="M4 38l8 12 12-8" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Brush-stroke highlight placed behind a word. */
export function Brush({ className = "" }: P) {
  return (
    <svg viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden className={className}>
      <path
        d="M4 26C60 12 140 8 296 14c-40 6-60 10-120 14 40 0 70 0 100 4-90 6-180 4-272-2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Wave({ className = "" }: P) {
  return (
    <svg viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden className={className}>
      <path
        d="M0 30c120-26 240-26 360 0s240 26 360 0 240-26 360 0 240 26 360 0v30H0Z"
        fill="currentColor"
      />
    </svg>
  );
}
