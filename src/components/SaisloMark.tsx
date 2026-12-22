export function SaisloMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#7CB518" />
      <rect x="11" y="11" width="42" height="42" rx="9" fill="none" stroke="#111111" strokeWidth="7" />
      <path
        fill="#111111"
        d="M32 46.2c-.4 0-8.8-5.7-11.4-10.2-1.7-2.9-1.5-6.6.8-8.7 1.9-1.8 4.8-1.8 6.8.1L32 31.2l3.8-3.8c2-1.9 4.9-1.9 6.8-.1 2.3 2.1 2.5 5.8.8 8.7-2.6 4.5-11 10.2-11.4 10.2z"
      />
    </svg>
  );
}
