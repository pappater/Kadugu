interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'w-6 h-6' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="24" height="24" rx="5" fill="var(--accent)" />
      <rect x="7" y="7" width="6.5" height="4" rx="1" fill="#ffffff" />
      <rect x="15.5" y="7" width="5.5" height="4" rx="1" fill="#ffffff" fillOpacity="0.82" />
      <rect x="7" y="12.75" width="4" height="4" rx="1" fill="#ffffff" fillOpacity="0.82" />
      <rect x="12.75" y="12.75" width="8.25" height="4" rx="1" fill="#ffffff" />
      <rect x="7" y="18.5" width="8.5" height="2.75" rx="1" fill="#ffffff" fillOpacity="0.92" />
      <rect x="17.25" y="18.5" width="3.75" height="2.75" rx="1" fill="#ffffff" fillOpacity="0.7" />
    </svg>
  );
}
