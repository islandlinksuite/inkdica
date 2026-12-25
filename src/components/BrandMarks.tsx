import { useState } from 'react';
import { OFFICIAL_LOGO_SRC } from '../data/seedData';

interface LogoProps {
  variant?: 'dark' | 'light';
  showTagline?: boolean;
  className?: string;
}

/**
 * Official INKdica logo rendered directly from the uploaded asset.
 * Uses a measured aspect-ratio crop frame so the wordmark, botanical K emblem,
 * and "BUILD • CONNECT • GROW" tagline remain large, balanced, and unclipped.
 *
 * - `variant="dark"`: For light surfaces; uses multiply blending to drop the white JPEG ground cleanly.
 * - `variant="light"`: For dark surfaces; places the full-color official mark on a crisp white plaque.
 */
export function InkdicaLogo({
  variant = 'dark',
  showTagline = false,
  className = '',
}: LogoProps) {
  const [imgError, setImgError] = useState(false);
  const isLight = variant === 'light';

  const sizeClass = showTagline ? 'h-12 sm:h-14' : 'h-9 sm:h-10';

  if (imgError) {
    return (
      <span
        className={`inline-flex flex-col items-start leading-none select-none whitespace-nowrap shrink-0 ${className}`}
      >
        <span
          className={`font-display text-2xl font-extrabold tracking-tight ${
            isLight ? 'text-white' : 'text-[#170C3B]'
          }`}
        >
          INKDICA
        </span>
        {showTagline && (
          <span
            className={`mt-1 text-[9.5px] font-bold uppercase tracking-[0.2em] ${
              isLight ? 'text-violet-200' : 'text-[#6D28D9]'
            }`}
          >
            Build &bull; Connect &bull; Grow
          </span>
        )}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 select-none ${
        isLight ? 'bg-white rounded-xl px-3.5 py-2 shadow-xs' : ''
      } ${className}`}
    >
      <span
        className={`relative overflow-hidden inline-flex items-center justify-center aspect-[2.35/1] ${sizeClass}`}
      >
        <img
          src={OFFICIAL_LOGO_SRC}
          alt="INKdica — Build · Connect · Grow"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`w-[122%] max-w-none h-auto shrink-0 -translate-y-[1.5%] ${
            isLight ? '' : 'mix-blend-multiply'
          }`}
        />
      </span>
    </span>
  );
}

/**
 * Multi-facet ribbon V mark aligned with the Vtopia Ecosystem badge in the banner.
 */
export function VtopiaLogo({ className = '' }: { className?: string }) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 40 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="vtopiaLeft" x1="4" y1="4" x2="20" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FACC15" />
          <stop offset="48%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#6D28D9" />
        </linearGradient>
        <linearGradient id="vtopiaRight" x1="20" y1="34" x2="36" y2="4" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="55%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#00D2B8" />
        </linearGradient>
      </defs>
      {/* Left ribbon */}
      <path d="M3 4L18.5 33L22.5 24.5L11.5 4H3Z" fill="url(#vtopiaLeft)" />
      {/* Inner shadow facet */}
      <path d="M11.5 4L20 20L24.5 11.5L19.5 4H11.5Z" fill="#4C1D95" fillOpacity="0.45" />
      {/* Right ribbon */}
      <path d="M18.5 33L37 4H28.5L18.5 23.5L18.5 33Z" fill="url(#vtopiaRight)" />
    </svg>
  );
}
