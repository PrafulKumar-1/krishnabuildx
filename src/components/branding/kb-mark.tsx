import { useId } from "react";

type KBMarkProps = {
  className?: string;
};

export function KBMark({ className }: KBMarkProps) {
  const gradientId = useId();
  const glowId = useId();

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="10"
          y1="10"
          x2="105"
          y2="105"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFF4C9" />
          <stop offset="55%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#8E6A13" />
        </linearGradient>
        <filter id={glowId} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <path
        d="M18 18V102"
        stroke={`url(#${gradientId})`}
        strokeWidth="8"
        strokeLinecap="round"
        filter={`url(#${glowId})`}
      />
      <path
        d="M22 60L58 18"
        stroke={`url(#${gradientId})`}
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M24 60L60 102"
        stroke={`url(#${gradientId})`}
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M70 18H86C96.4934 18 105 26.5066 105 37C105 47.4934 96.4934 56 86 56H70V18Z"
        stroke={`url(#${gradientId})`}
        strokeWidth="8"
        strokeLinejoin="round"
      />
      <path
        d="M70 56H88C98.4934 56 107 64.5066 107 75C107 85.4934 98.4934 94 88 94H70V56Z"
        stroke={`url(#${gradientId})`}
        strokeWidth="8"
        strokeLinejoin="round"
      />
    </svg>
  );
}
