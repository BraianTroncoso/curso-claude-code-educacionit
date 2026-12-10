export default function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`mga-brand${compact ? " mga-brand--compact" : ""}`}>
      <svg viewBox="0 0 96 96" fill="none" aria-hidden="true">
        <rect x="8" y="8" width="80" height="80" rx="18" fill="#0A2FF1" />
        <rect
          x="14"
          y="14"
          width="68"
          height="68"
          rx="12"
          stroke="white"
          strokeWidth="6"
        />
        <path d="M28 29H40V67H28V29Z" fill="white" />
        <path d="M45 29H70V40H63V67H51V40H45V29Z" fill="white" />
      </svg>
      <span className="mga-brand__name">
        Educacion<span className="mga-brand__dot">IT</span>
      </span>
      {!compact && (
        <span className="mga-brand__descriptor">
          Claude
          <br />
          Academy
        </span>
      )}
    </span>
  );
}
