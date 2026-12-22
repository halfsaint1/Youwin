import { site } from "@/lib/site";

// A responsive web lockup. The original print artwork remains available unchanged.
export function Wordmark({ inverse = false }: { inverse?: boolean }) {
  const green = inverse ? "var(--lime)" : "#448309";
  return (
    <svg
      viewBox="0 0 228 64"
      width="182"
      height="51"
      role="img"
      aria-label={site.name}
      className={
        inverse
          ? "block w-[206px] h-auto text-white"
          : "block w-[155px] h-auto text-ink xl:w-[182px]"
      }
      fill="currentColor"
    >
      <path d="M1 12 26 1l25 10-25 10z" />
      <path d="M14 19.7 26 24l12-4.9v5.3c-7.6-2.4-16-1.2-24 3.1z" />
      <path
        stroke={green}
        strokeWidth="2.5"
        strokeLinecap="round"
        d="M6 16v10"
      />
      <circle cx="6" cy="26" r="2.3" fill={green} />
      <circle cx="21.5" cy="32.8" r="6" fill={green} />
      <path
        fill={green}
        d="M2 32.5Q9.5 41 17 44Q32 35 46.5 17Q36.7 39 17.8 61.1A24.7 24.7 0 0 1 2 32.5"
      />
      <g
        stroke="currentColor"
        strokeWidth="3.3"
        strokeLinecap="round"
        fill="none"
      >
        <path d="M46.8 26.5A24 24 0 0 1 23 61M24 61Q40 52 43.5 32M30.5 51Q36.5 53.2 44.3 52.3M37.3 41.2Q44 42.8 49 41" />
      </g>
      <text
        x="60"
        y="43"
        fontSize="53"
        letterSpacing="-3.2"
        fontWeight="820"
        textLength="165"
        lengthAdjust="spacingAndGlyphs"
      >
        You<tspan fill={green}>Win</tspan>
      </text>
      <text
        x="62"
        y="59"
        fontSize="10"
        fontWeight="700"
        letterSpacing="1.15"
        textLength="164"
        lengthAdjust="spacingAndGlyphs"
      >
        EDUCATIONAL CONSULTING
      </text>
    </svg>
  );
}
