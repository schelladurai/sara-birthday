import { useEffect } from "react";
import confetti from "canvas-confetti";

export const fireConfetti = () => {
  const colors = ["#d97a4a", "#e6b54a", "#7a9b6e", "#5d8aab", "#e8a8a8", "#f5e9d6"];
  const end = Date.now() + 1200;
  (function frame() {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 70,
      origin: { x: 0, y: 0.8 },
      colors,
      scalar: 1.1,
    });
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 70,
      origin: { x: 1, y: 0.8 },
      colors,
      scalar: 1.1,
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
  confetti({
    particleCount: 120,
    spread: 100,
    origin: { y: 0.3 },
    colors,
    scalar: 1.2,
  });
};

export const ConfettiOnLoad = () => {
  useEffect(() => {
    const t = setTimeout(fireConfetti, 400);
    return () => clearTimeout(t);
  }, []);
  return null;
};