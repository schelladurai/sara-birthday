/* Tiny floating Copenhagen illustrations sprinkled in the margins */
export const CopenhagenAccents = () => (
  <>
    <div className="pointer-events-none fixed bottom-6 left-6 hidden opacity-60 lg:block">
      <Bike />
    </div>
    <div className="pointer-events-none fixed bottom-6 right-6 hidden opacity-60 lg:block">
      <Mermaid />
    </div>
  </>
);

const Bike = () => (
  <svg width="72" height="48" viewBox="0 0 72 48" fill="none">
    <circle cx="14" cy="34" r="11" stroke="hsl(var(--ink))" strokeWidth="1.5" />
    <circle cx="58" cy="34" r="11" stroke="hsl(var(--ink))" strokeWidth="1.5" />
    <circle cx="14" cy="34" r="1.5" fill="hsl(var(--ink))" />
    <circle cx="58" cy="34" r="1.5" fill="hsl(var(--ink))" />
    <path d="M14 34 L34 14 L52 34 M34 14 L40 14 M58 34 L44 14" stroke="hsl(var(--ink))" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M40 12 L46 8" stroke="hsl(var(--ink))" strokeWidth="1.5" strokeLinecap="round" />
    <rect x="50" y="12" width="8" height="3" rx="1" fill="hsl(var(--nyhavn-terracotta))" />
  </svg>
);

const Mermaid = () => (
  <svg width="56" height="72" viewBox="0 0 56 72" fill="none">
    <circle cx="28" cy="14" r="7" fill="hsl(var(--ink))" />
    <path d="M22 22 Q28 30 34 22 L36 42 Q28 48 20 42 Z" fill="hsl(var(--ink))" />
    <path d="M20 42 Q14 56 22 64 Q28 58 34 64 Q42 56 36 42 Z" fill="hsl(var(--nyhavn-sage))" />
    <path d="M22 64 Q14 68 10 64 M34 64 Q42 68 46 64" stroke="hsl(var(--nyhavn-sage))" strokeWidth="2" fill="none" strokeLinecap="round" />
  </svg>
);