import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { fireConfetti } from "./ConfettiOnLoad";

export const Cake = () => {
  const [blown, setBlown] = useState(false);
  const handleBlow = () => {
    if (blown) return;
    setBlown(true);
    fireConfetti();
  };

  return (
    <section className="relative px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl text-center">
        <p className="font-hand text-2xl text-nyhavn-mustard">one more thing</p>
        <h2 className="font-display text-4xl font-medium text-ink sm:text-6xl">
          Make a <span className="italic">wish</span>
        </h2>

        <div className="relative mx-auto mt-12 flex h-[340px] w-full max-w-md items-end justify-center">
          <svg viewBox="0 0 320 340" className="h-full w-full">
            {/* plate */}
            <ellipse cx="160" cy="320" rx="140" ry="10" fill="hsl(var(--ink) / 0.15)" />
            <ellipse cx="160" cy="316" rx="140" ry="12" fill="hsl(var(--cream))" stroke="hsl(var(--border))" />

            {/* bottom tier */}
            <rect x="40" y="230" width="240" height="80" rx="6" fill="hsl(var(--nyhavn-terracotta))" />
            <path d="M40 240 Q60 250 80 240 T 120 240 T 160 240 T 200 240 T 240 240 T 280 240 L 280 250 L 40 250 Z" fill="hsl(var(--cream))" />
            {/* dots */}
            {[60, 100, 140, 180, 220, 260].map((x) => (
              <circle key={x} cx={x} cy={278} r="4" fill="hsl(var(--nyhavn-mustard))" />
            ))}

            {/* middle tier */}
            <rect x="70" y="170" width="180" height="64" rx="5" fill="hsl(var(--nyhavn-blush))" />
            <path d="M70 180 Q90 190 110 180 T 150 180 T 190 180 T 230 180 T 250 180 L 250 190 L 70 190 Z" fill="hsl(var(--cream))" />

            {/* top tier */}
            <rect x="105" y="120" width="110" height="52" rx="4" fill="hsl(var(--nyhavn-mustard))" />
            <path d="M105 130 Q120 140 140 130 T 180 130 T 215 130 L 215 140 L 105 140 Z" fill="hsl(var(--cream))" />

            {/* candles */}
            {[130, 160, 190].map((x) => (
              <rect key={x} x={x - 3} y={80} width="6" height="42" fill="hsl(var(--nyhavn-sage))" />
            ))}

            {/* flames */}
            <AnimatePresence>
              {!blown &&
                [130, 160, 190].map((x, i) => (
                  <motion.g
                    key={x}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    {/* glow */}
                    <circle cx={x} cy={70} r={18} fill="hsl(42 100% 60% / 0.18)" />
                    <motion.ellipse
                      cx={x}
                      cy={70}
                      rx={5}
                      ry={10}
                      fill="hsl(42 100% 60%)"
                      animate={{ ry: [10, 12, 9, 11, 10], rx: [5, 4.5, 5.5, 4.7, 5] }}
                      transition={{ duration: 0.6, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <motion.ellipse
                      cx={x}
                      cy={72}
                      rx={2.5}
                      ry={5}
                      fill="hsl(20 90% 55%)"
                      animate={{ opacity: [0.9, 1, 0.85] }}
                      transition={{ duration: 0.5, repeat: Infinity }}
                    />
                  </motion.g>
                ))}
            </AnimatePresence>

            {/* smoke after blowing */}
            <AnimatePresence>
              {blown &&
                [130, 160, 190].map((x, i) => (
                  <motion.g key={`smoke-${x}`}>
                    {[0, 1, 2].map((j) => (
                      <motion.circle
                        key={j}
                        cx={x}
                        cy={70}
                        r={4}
                        fill="hsl(var(--muted-foreground))"
                        initial={{ opacity: 0.7, y: 0, scale: 1 }}
                        animate={{ opacity: 0, y: -60 - j * 10, scale: 2.5, x: (i - 1) * 6 }}
                        transition={{ duration: 2.4, delay: j * 0.2 + i * 0.1 }}
                      />
                    ))}
                  </motion.g>
                ))}
            </AnimatePresence>
          </svg>
        </div>

        <motion.button
          onClick={handleBlow}
          whileTap={{ scale: 0.96 }}
          whileHover={{ scale: blown ? 1 : 1.03 }}
          disabled={blown}
          className="mt-4 rounded-full bg-ink px-8 py-4 text-base font-medium text-cream shadow-[var(--shadow-soft)] transition disabled:opacity-60 sm:text-lg"
        >
          {blown ? "✨ Wish made" : "💨 Blow out the candles"}
        </motion.button>

        <AnimatePresence>
          {blown && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 font-hand text-3xl text-nyhavn-terracotta"
            >
              Make a wish, Sara ✨
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};