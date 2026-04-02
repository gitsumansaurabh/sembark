interface BadgeProps {
  count: number;
  className?: string;
}

export function Badge({ count, className = "" }: BadgeProps) {
  if (count <= 0) return null;

  return (
    <span
      key={count}
      className={`absolute -top-2 -right-2 flex h-5 min-w-5 items-center justify-center
        rounded-full bg-primary text-[11px] font-bold text-white px-1
        animate-bounce-in shadow-sm ${className}`}
      aria-label={`${count} items in cart`}
    >
      {count > 99 ? "99+" : count}
    </span>
  );
}
