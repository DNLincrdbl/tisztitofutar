/** Small porthole mark used in logos. */
export function PortholeMark({ className = "h-7 w-7", fill = "currentColor" }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="15" fill="none" stroke={fill} strokeWidth="3" />
      <circle cx="16" cy="16" r="9" fill={fill} />
      <path d="M10.5 13.5a6.5 6.5 0 0 1 6-4.4" stroke="var(--bg, #fff)" strokeWidth="2" strokeLinecap="round" fill="none" opacity=".8" />
    </svg>
  );
}
