// Inline SVG icons styled after the mockup / brand collateral.

export function VialoraMark({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <path
        d="M6 8 L20 42 L27 42 L13 8 Z"
        fill="#D9A13B"
      />
      <path
        d="M42 8 L28 42 L24.5 33.5 L35 8 Z"
        fill="#D9A13B"
      />
      <rect x="34" y="4" width="9" height="3.2" rx="1.6" fill="#D9A13B" />
    </svg>
  );
}

export function CalculatorIcon({ size = 38, color = "#fff" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="2.5" width="16" height="19" rx="2.5" stroke={color} strokeWidth="1.8" />
      <rect x="7" y="5.5" width="10" height="4" rx="1" stroke={color} strokeWidth="1.6" />
      <circle cx="8.5" cy="13" r="1.1" fill={color} />
      <circle cx="12" cy="13" r="1.1" fill={color} />
      <circle cx="15.5" cy="13" r="1.1" fill={color} />
      <circle cx="8.5" cy="17" r="1.1" fill={color} />
      <circle cx="12" cy="17" r="1.1" fill={color} />
      <circle cx="15.5" cy="17" r="1.1" fill={color} />
    </svg>
  );
}

export function PencilIcon({ size = 20, color = "#fff" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17v3Z"
        stroke={color}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M13.5 6.5l3 3" stroke={color} strokeWidth="1.8" />
    </svg>
  );
}

export function ChartIcon({ size = 20, color = "#fff" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="5" y="12" width="3.4" height="7" rx="0.8" fill={color} />
      <rect x="10.3" y="8.5" width="3.4" height="10.5" rx="0.8" fill={color} />
      <rect x="15.6" y="5" width="3.4" height="14" rx="0.8" fill={color} />
    </svg>
  );
}

export function DollarIcon({ size = 20, color = "#C9962E" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M16 8.2c-.7-1.3-2.1-2-3.9-2-2.2 0-3.8 1.1-3.8 2.9 0 4 8 2 8 6 0 1.9-1.7 3-4.1 3-2 0-3.5-.8-4.2-2.2"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path d="M12 3.5v17" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function CardFeeIcon({ size = 20, color = "#C9962E" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="6" width="18" height="13" rx="2.2" stroke={color} strokeWidth="1.8" />
      <rect x="3.6" y="9.2" width="16.8" height="2.8" fill={color} />
      <path d="M6.5 15.6h5" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function PersonIcon({ size = 20, color = "#3C4A6B" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="8.5" r="3.4" stroke={color} strokeWidth="1.8" />
      <path
        d="M5.5 19.5c.9-3 3.4-4.6 6.5-4.6s5.6 1.6 6.5 4.6"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PeopleIcon({ size = 20, color = "#3C4A6B" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="9" cy="9" r="3" stroke={color} strokeWidth="1.7" />
      <path d="M3.5 19c.8-2.6 2.9-4 5.5-4s4.7 1.4 5.5 4" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="16.8" cy="8" r="2.3" stroke={color} strokeWidth="1.7" />
      <path d="M16 12.6c2.4 0 4.1 1.2 4.8 3.4" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function TrophyIcon({ size = 34, color = "#C9962E" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 4h10v4.5a5 5 0 0 1-10 0V4Z"
        stroke={color}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M7 5.5H4.5a3 3 0 0 0 3 4.4M17 5.5h2.5a3 3 0 0 1-3 4.4" stroke={color} strokeWidth="1.8" />
      <path d="M12 13.5v3.2M8.5 20h7M10 20v-1.8a2 2 0 0 1 4 0V20" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function NoteIcon({ size = 18, color = "#C9962E" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 3.5h9l3.5 3.5v13.5H6V3.5Z"
        stroke={color}
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M9 10h6M9 13.5h6M9 17h4" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}
