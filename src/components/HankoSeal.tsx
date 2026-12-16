interface HankoSealProps {
  mark: string;
  size?: "sm" | "md";
  className?: string;
}

export function HankoSeal({
  mark,
  size = "sm",
  className = "",
}: HankoSealProps) {
  const sizeClasses =
    size === "sm"
      ? "h-6 min-w-6 px-1.5 text-[10px] tracking-[0.08em]"
      : "h-8 min-w-8 px-2 text-xs tracking-[0.12em]";

  return (
    <span
      className={`hanko-seal select-none ${sizeClasses} ${className}`}
      aria-hidden="true"
    >
      {mark}
    </span>
  );
}
