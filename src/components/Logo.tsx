/** Biểu tượng ống kính đơn giản cho TeamLens. */
export default function Logo({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#6366f1" />
      <circle cx="16" cy="16" r="8" fill="none" stroke="#fff" strokeWidth="2.5" />
      <circle cx="16" cy="16" r="3" fill="#fff" />
    </svg>
  )
}
