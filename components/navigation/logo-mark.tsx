type LogoMarkProps = Readonly<{
  className?: string;
  tone?: "light" | "dark";
}>;

/**
 * Codevera mark: a "c" whose opening holds a text cursor, i.e. code being written.
 * Light tone = dark tile for light backgrounds; dark tone = light tile for dark backgrounds.
 */
export function LogoMark({ className, tone = "light" }: LogoMarkProps) {
  const tile = tone === "dark" ? "#faf8f5" : "#151311";
  const stroke = tone === "dark" ? "#151311" : "#faf8f5";

  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
      <rect fill={tile} height="32" rx="8" width="32" />
      <path
        d="M21.6 10.9A7.4 7.4 0 1 0 21.6 21.1"
        fill="none"
        stroke={stroke}
        strokeLinecap="round"
        strokeWidth="3.4"
      />
      <rect fill="#ec5a24" height="5.2" rx="1" width="3.2" x="22.4" y="13.4" />
    </svg>
  );
}
