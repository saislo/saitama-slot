export function SaisloMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="18" fill="#0F172A" />
      <path d="M10 44c8-18 16-26 22-26s14 8 22 26" fill="none" stroke="#F97316" strokeWidth="4" strokeLinecap="round" />
      <circle cx="32" cy="28" r="7" fill="#F7F6F2" />
      <path d="M32 21v14" stroke="#0F766E" strokeWidth="3" strokeLinecap="round" />
      <path d="M25 35h14" stroke="#0F766E" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function SaisloWordmark({ className }: { className?: string }) {
  return (
    <span className={className}>
      <SaisloMark className="brand-mark" />
      <span className="brand-copy">
        <b>埼スロ</b>
        <small>埼玉徹底調査</small>
      </span>
    </span>
  );
}
