import React from 'react';

export const CloudFallback: React.FC = () => {
  return (
    <div className="relative w-full h-[340px] sm:h-[400px] lg:h-[420px] flex items-center justify-center overflow-hidden">
      <svg
        viewBox="0 0 380 280"
        className="relative w-72 sm:w-96 h-auto"
        fill="none"
        aria-label="Ecocloud Tech multi-tier cloud infrastructure illustration"
      >
        <ellipse cx="190" cy="226" rx="135" ry="22" fill="#030712" fillOpacity="0.6" stroke="#FF9900" strokeOpacity="0.75" strokeWidth="2" />
        <ellipse cx="190" cy="196" rx="108" ry="18" fill="#071127" fillOpacity="0.6" stroke="#9561FF" strokeOpacity="0.7" strokeWidth="1.8" />
        <ellipse cx="190" cy="166" rx="82" ry="14" fill="#071127" fillOpacity="0.6" stroke="#00C8FF" strokeOpacity="0.85" strokeWidth="2" />
        <path
          d="M126 132h128a26 26 0 0 0 4-51.6A38 38 0 0 0 185 68a28 28 0 0 0-59 64Z"
          fill="#00C8FF"
          fillOpacity="0.18"
          stroke="#00C8FF"
          strokeWidth="2.4"
        />
        <circle cx="72" cy="108" r="9" fill="#14122B" stroke="#FF9900" strokeWidth="2" />
        <circle cx="308" cy="108" r="9" fill="#14122B" stroke="#00C8FF" strokeWidth="2" />
        <circle cx="88" cy="168" r="8" fill="#14122B" stroke="#5CE65C" strokeWidth="2" />
        <circle cx="292" cy="168" r="8" fill="#14122B" stroke="#A855F7" strokeWidth="2" />
        <line x1="81" y1="108" x2="128" y2="112" stroke="#FF9900" strokeOpacity="0.5" strokeDasharray="4 4" />
        <line x1="299" y1="108" x2="252" y2="112" stroke="#00C8FF" strokeOpacity="0.5" strokeDasharray="4 4" />
      </svg>
    </div>
  );
};
