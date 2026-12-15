interface LogoProps {
  variant?: 'dark' | 'light';
  showTagline?: boolean;
  className?: string;
}

/**
 * Official Inkdica purely typographic wordmark:
 * Bold modern sans-serif typography in solid deep royal blue (#14388C)
 * with a standard vertical stem for "K" and zero leaf or graphic symbols.
 */
export function InkdicaLogo({
  variant = 'dark',
  showTagline = false,
  className = '',
}: LogoProps) {
  const wordmarkColor = variant === 'dark' ? 'text-[#14388C]' : 'text-white';
  const taglineColor = variant === 'dark' ? 'text-[#14388C]/80' : 'text-sky-200';

  return (
    <span
      className={`inline-flex flex-col items-start leading-none select-none whitespace-nowrap shrink-0 ${className}`}
    >
      <span
        className={`font-display text-2xl sm:text-[26px] font-extrabold tracking-tight ${wordmarkColor}`}
      >
        Inkdica
      </span>
      {showTagline && (
        <span
          className={`mt-1 text-[9.5px] sm:text-[10px] font-semibold uppercase tracking-[0.18em] ${taglineColor}`}
        >
          BUILD &bull; CONNECT &bull; GROW
        </span>
      )}
    </span>
  );
}

export function VtopiaLogo({ className = '' }: { className?: string }) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 6L18 32L32 6H25.2L18 19.8L10.8 6H4Z" fill="#0EA5E9" />
      <path d="M10.8 6L18 19.8L22.2 11.8L17.4 6H10.8Z" fill="#14388C" />
      <path d="M18 32L25.2 6H29.5L18 32Z" fill="#00A896" fillOpacity="0.9" />
    </svg>
  );
}
