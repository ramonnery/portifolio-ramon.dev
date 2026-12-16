interface SectionDividerProps {
  variant?: "wave" | "brush";
}

export function SectionDivider({ variant = "wave" }: SectionDividerProps) {
  if (variant === "brush") {
    return (
      <div
        className="mx-auto my-2 w-full max-w-7xl px-4 sm:px-6 lg:px-8"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1200 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-full opacity-70"
          preserveAspectRatio="none"
        >
          <path
            d="M0 16 C140 11, 290 21, 460 14 C640 7, 810 19, 980 12 C1080 8, 1145 14, 1200 13"
            stroke="#2A3140"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
          <path
            d="M220 15 C340 12, 480 18, 610 13"
            stroke="#D97736"
            strokeOpacity="0.55"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      className="mx-auto my-2 w-full max-w-7xl px-4 sm:px-6 lg:px-8"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1200 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-8 w-full"
        preserveAspectRatio="none"
      >
        <path
          d="M0 34 C90 34, 120 12, 210 12 C300 12, 330 34, 420 34 C510 34, 540 12, 630 12 C720 12, 750 34, 840 34 C930 34, 960 12, 1050 12 C1120 12, 1155 28, 1200 32"
          stroke="#2A3140"
          strokeWidth="1.2"
        />
        <path
          d="M40 38 C130 38, 160 18, 250 18 C340 18, 370 38, 460 38 C550 38, 580 18, 670 18 C760 18, 790 38, 880 38"
          stroke="#D97736"
          strokeOpacity="0.32"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
