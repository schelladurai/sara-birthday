import { motion } from "framer-motion";

const balloons = [
  { color: "hsl(var(--nyhavn-terracotta))", left: "8%", delay: 0, dur: 7 },
  { color: "hsl(var(--nyhavn-mustard))", left: "18%", delay: 1.2, dur: 8 },
  { color: "hsl(var(--nyhavn-sage))", left: "82%", delay: 0.6, dur: 7.5 },
  { color: "hsl(var(--nyhavn-blue))", left: "92%", delay: 1.8, dur: 6.8 },
  { color: "hsl(var(--nyhavn-blush))", left: "72%", delay: 2.4, dur: 8.5 },
];

export const Hero = () => (
  <section className="relative overflow-hidden px-6 pt-28 pb-20 sm:pt-32 sm:pb-28">
    {/* Floating balloons */}
    {balloons.map((b, i) => (
      <motion.div
        key={i}
        className="pointer-events-none absolute top-10 hidden sm:block"
        style={{ left: b.left }}
        animate={{ y: [0, -20, 0], rotate: [-3, 3, -3] }}
        transition={{ duration: b.dur, repeat: Infinity, delay: b.delay, ease: "easeInOut" }}
      >
        <Balloon color={b.color} />
      </motion.div>
    ))}

    {/* Bunting */}
    <Bunting />

    <div className="relative mx-auto max-w-4xl text-center">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-4 font-hand text-2xl text-nyhavn-terracotta sm:text-3xl"
      >
        from us, with love
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="font-display text-[clamp(3rem,11vw,8rem)] font-medium leading-[0.95] text-ink"
      >
        Tillykke,
        <br />
        <span className="italic text-nyhavn-terracotta">Sara</span>
        <motion.span
          animate={{ rotate: [0, 14, -10, 14, 0] }}
          transition={{ duration: 1.6, delay: 1.2, repeat: Infinity, repeatDelay: 4 }}
          className="ml-2 inline-block"
        >
          🎂
        </motion.span>
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl"
      >
        Five letters are waiting for you. Open them in any order. They're all for you.
      </motion.p>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="mt-10 flex items-center justify-center gap-3 text-sm text-muted-foreground"
      >
        <span className="h-px w-12 bg-border" />
        <span className="font-hand text-xl text-ink">scroll to open ↓</span>
        <span className="h-px w-12 bg-border" />
      </motion.div>
    </div>
  </section>
);

const Balloon = ({ color }: { color: string }) => (
  <svg width="64" height="92" viewBox="0 0 64 92" fill="none">
    <ellipse cx="32" cy="34" rx="26" ry="32" fill={color} />
    <ellipse cx="24" cy="22" rx="6" ry="10" fill="white" opacity="0.35" />
    <path d="M32 66 L28 72 L36 72 Z" fill={color} />
    <path d="M32 72 Q34 80 30 86 Q34 90 32 92" stroke="hsl(var(--ink))" strokeWidth="1" fill="none" opacity="0.4" />
  </svg>
);

const Bunting = () => (
  <svg
    className="pointer-events-none absolute left-0 right-0 top-0 w-full"
    viewBox="0 0 1200 80"
    preserveAspectRatio="none"
    style={{ height: 80 }}
  >
    <path d="M0 10 Q600 70 1200 10" stroke="hsl(var(--ink) / 0.3)" strokeWidth="1.5" fill="none" />
    {Array.from({ length: 16 }).map((_, i) => {
      const x = (i / 15) * 1200;
      const y = 10 + Math.sin((i / 15) * Math.PI) * 50;
      const colors = [
        "hsl(var(--nyhavn-terracotta))",
        "hsl(var(--nyhavn-mustard))",
        "hsl(var(--nyhavn-sage))",
        "hsl(var(--nyhavn-blue))",
        "hsl(var(--nyhavn-blush))",
      ];
      return (
        <polygon
          key={i}
          points={`${x - 10},${y} ${x + 10},${y} ${x},${y + 20}`}
          fill={colors[i % colors.length]}
        />
      );
    })}
  </svg>
);