import React from 'react';

interface EcoCloudLogoProps {
  showTagline?: boolean;
  compact?: boolean;
  shortName?: boolean;
}

export const EcoCloudLogo: React.FC<EcoCloudLogoProps> = ({
  showTagline = false,
  compact = false,
  shortName = false,
}) => {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={compact ? 34 : 40}
        height={compact ? 34 : 40}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="ecoCloudStroke" x1="10" y1="16" x2="54" y2="46" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00C8FF" />
            <stop offset="0.6" stopColor="#60A5FA" />
            <stop offset="1" stopColor="#A855F7" />
          </linearGradient>
          <linearGradient id="ecoLeafFill" x1="28" y1="22" x2="44" y2="38" gradientUnits="userSpaceOnUse">
            <stop stopColor="#5CE65C" />
            <stop offset="1" stopColor="#22C55E" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="60" height="60" rx="14" fill="#07152D" stroke="#233957" strokeWidth="2" />
        <path
          d="M20.5 44h23.5a9 9 0 0 0 1.4-17.88A13.2 13.2 0 0 0 20 23.2 9.6 9.6 0 0 0 20.5 44Z"
          fill="url(#ecoCloudStroke)"
          fillOpacity="0.16"
          stroke="url(#ecoCloudStroke)"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path
          d="M29 37.5c0-7.8 5.8-13 13.5-13.5-0.6 7.8-5.8 13.5-13.5 13.5Z"
          fill="url(#ecoLeafFill)"
        />
        <path
          d="M29.4 37.1c3-3 6.5-5.6 10.6-7.6"
          stroke="#020817"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-tight">
        <span className="font-heading text-base sm:text-lg font-bold tracking-tight text-[var(--text-primary)]">
          Eco<span className="text-[var(--accent-primary)]">cloud</span>
          {!shortName && (
            <>
              {' '}
              <span className="text-[var(--accent-secondary)]">Tech</span>
            </>
          )}
        </span>
        {showTagline && (
          <span className="text-[10px] sm:text-[11px] font-medium tracking-wide text-[#A8B4C9]">
            Sustainable Cloud. Real Business Impact.
          </span>
        )}
      </span>
    </span>
  );
};

