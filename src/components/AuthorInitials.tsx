export function AuthorInitials({ name, className }: { name: string; className: string }) {
  const initials = name.trim().split(/\s+/).slice(-2).map((part) => part[0]).join('');

  return (
    <span
      aria-hidden="true"
      className={`inline-grid shrink-0 place-items-center rounded-full bg-blue-50 text-xs font-bold text-[#10233F] ${className}`}
    >
      {initials}
    </span>
  );
}
