export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="14" className="fill-primary-deep" />
      <circle cx="44" cy="20" r="7" className="fill-accent" />
      <path d="M32 52V26" className="stroke-primary-foreground" strokeWidth="4" strokeLinecap="round" />
      <path d="M32 36c-9 0-14-6-14-13 8 0 14 5 14 13zM32 30c0-8 6-13 14-13 0 7-5 13-14 13z" className="fill-success" />
      <path d="M12 52h40" className="stroke-soil-light" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
