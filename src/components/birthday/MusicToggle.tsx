import { useEffect, useRef, useState } from "react";
import { Music, VolumeX } from "lucide-react";

// Tiny WebAudio "Happy Birthday" melody — no external assets.
const NOTES: [number, number][] = [
  // freq (Hz), duration (s)
  [392, 0.4], [392, 0.2], [440, 0.6], [392, 0.6], [523, 0.6], [494, 1.2],
  [392, 0.4], [392, 0.2], [440, 0.6], [392, 0.6], [587, 0.6], [523, 1.2],
  [392, 0.4], [392, 0.2], [784, 0.6], [659, 0.6], [523, 0.6], [494, 0.6], [440, 1.2],
  [698, 0.4], [698, 0.2], [659, 0.6], [523, 0.6], [587, 0.6], [523, 1.4],
];

export const MusicToggle = () => {
  const [playing, setPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const stopRef = useRef<(() => void) | null>(null);

  useEffect(() => () => stopRef.current?.(), []);

  const start = async () => {
    const Ctor = window.AudioContext || (window as any).webkitAudioContext;
    const ctx: AudioContext = ctxRef.current ?? new Ctor();
    ctxRef.current = ctx;
    await ctx.resume();

    let cancelled = false;
    const playOnce = async () => {
      let t = ctx.currentTime + 0.05;
      const oscs: OscillatorNode[] = [];
      NOTES.forEach(([f, d]) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.value = f;
        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(0.12, t + 0.04);
        gain.gain.linearRampToValueAtTime(0, t + d * 0.6);
        osc.connect(gain).connect(ctx.destination);
        osc.start(t);
        osc.stop(t + d);
        oscs.push(osc);
        t += d * 0.6;
      });
      const totalMs = (t - ctx.currentTime) * 1000;
      stopRef.current = () => {
        cancelled = true;
        oscs.forEach((o) => { try { o.stop(); } catch {} });
      };
      await new Promise((r) => setTimeout(r, totalMs + 300));
      if (!cancelled) playOnce();
    };
    playOnce();
    setPlaying(true);
  };

  const stop = () => {
    stopRef.current?.();
    stopRef.current = null;
    setPlaying(false);
  };

  return (
    <button
      onClick={() => (playing ? stop() : start())}
      className="fixed top-5 right-5 z-50 flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-2 text-sm font-medium text-ink shadow-[var(--shadow-soft)] backdrop-blur transition hover:scale-105 hover:bg-card"
      aria-label={playing ? "Pause birthday music" : "Play birthday music"}
    >
      {playing ? <VolumeX className="h-4 w-4" /> : <Music className="h-4 w-4" />}
      <span className="hidden sm:inline">{playing ? "Hush" : "Play tune"}</span>
    </button>
  );
};