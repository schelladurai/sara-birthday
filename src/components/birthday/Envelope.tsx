import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Message } from "@/data/messages";
import { fireConfetti } from "./ConfettiOnLoad";

const colorMap: Record<Message["color"], string> = {
  mustard: "hsl(var(--nyhavn-mustard))",
  terracotta: "hsl(var(--nyhavn-terracotta))",
  sage: "hsl(var(--nyhavn-sage))",
  blue: "hsl(var(--nyhavn-blue))",
  blush: "hsl(var(--nyhavn-blush))",
};

export const Envelope = ({ msg, index }: { msg: Message; index: number }) => {
  const [open, setOpen] = useState(false);
  const color = colorMap[msg.color];

  return (
    <>
      <motion.button
        onClick={() => {
          setOpen(true);
          fireConfetti();
        }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, delay: index * 0.08 }}
        whileHover={{ y: -8, rotate: index % 2 === 0 ? -1.5 : 1.5 }}
        className="group relative aspect-[3/2] w-full overflow-hidden rounded-lg text-left shadow-[var(--shadow-envelope)] transition"
        style={{ backgroundColor: color }}
        aria-label={`Open letter from ${msg.from}`}
      >
        {/* envelope body texture */}
        <div className="absolute inset-0 paper-grain opacity-50" />
        {/* flap */}
        <div
          className="absolute inset-x-0 top-0 h-1/2"
          style={{
            background: `linear-gradient(180deg, ${color} 0%, hsl(0 0% 0% / 0.08) 100%)`,
            clipPath: "polygon(0 0, 100% 0, 50% 100%)",
          }}
        />
        {/* seam lines */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "linear-gradient(135deg, transparent 49.5%, hsl(0 0% 0% / 0.25) 50%, transparent 50.5%), linear-gradient(45deg, transparent 49.5%, hsl(0 0% 0% / 0.25) 50%, transparent 50.5%)",
          }}
        />
        {/* wax seal */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-wax shadow-[inset_-4px_-6px_8px_hsl(0_0%_0%/0.35),0_4px_8px_hsl(0_0%_0%/0.3)] sm:h-16 sm:w-16">
            <span className="font-display text-xl italic text-cream sm:text-2xl">S</span>
          </div>
        </div>
        {/* nameplate */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-sm bg-cream/95 px-3 py-1 text-xs font-medium tracking-wide text-ink shadow-sm sm:text-sm">
          to: <span className="font-hand text-base">Sara</span> · from{" "}
          <span className="font-display italic">{msg.from}</span>
          {msg.lang === "da" && <span className="ml-1">🇩🇰</span>}
        </div>
        <span className="absolute inset-x-0 -bottom-8 text-center text-xs text-ink opacity-0 transition group-hover:bottom-2 group-hover:opacity-70">
          click to open
        </span>
      </motion.button>

      <AnimatePresence>
        {open && <Letter msg={msg} color={color} onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </>
  );
};

const Letter = ({
  msg,
  color,
  onClose,
}: {
  msg: Message;
  color: string;
  onClose: () => void;
}) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    onClick={onClose}
    className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 px-4 backdrop-blur-sm"
  >
    <motion.div
      initial={{ y: 60, rotate: -2, opacity: 0 }}
      animate={{ y: 0, rotate: 0, opacity: 1 }}
      exit={{ y: 60, rotate: 2, opacity: 0 }}
      transition={{ type: "spring", damping: 18, stiffness: 180 }}
      onClick={(e) => e.stopPropagation()}
      className="paper-grain relative w-full max-w-lg rounded-md bg-cream p-8 shadow-[var(--shadow-soft)] sm:p-12"
      style={{ borderTop: `8px solid ${color}` }}
    >
      <button
        onClick={onClose}
        className="absolute right-4 top-4 text-2xl leading-none text-muted-foreground transition hover:text-ink"
        aria-label="Close letter"
      >
        ×
      </button>
      <p className="font-hand text-2xl text-muted-foreground">Dear Sara,</p>
      <p className="mt-6 whitespace-pre-line font-display text-xl leading-relaxed text-ink sm:text-2xl">
        {msg.text}
      </p>
      <div className="mt-8 flex items-end justify-between">
        <p className="font-hand text-3xl text-ink" style={{ color }}>
          — {msg.from}
        </p>
        {msg.lang === "da" && <span className="text-2xl">🇩🇰</span>}
      </div>
    </motion.div>
  </motion.div>
);