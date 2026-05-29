const greetings = [
  "Tillykke med fødselsdagen",
  "Happy Birthday",
  "Joyeux Anniversaire",
  "Feliz Cumpleaños",
  "Buon Compleanno",
  "जन्मदिन मुबारक",
  "শুভ জন্মদিন",
  "Tillykke",
];

export const Footer = () => (
  <footer className="relative mt-10 overflow-hidden border-t border-border bg-cream/60">
    <div className="flex gap-12 whitespace-nowrap py-5 font-display text-2xl italic text-muted-foreground animate-marquee">
      {[...greetings, ...greetings, ...greetings].map((g, i) => (
        <span key={i} className="flex items-center gap-12">
          {g}
          <span className="text-nyhavn-terracotta">✦</span>
        </span>
      ))}
    </div>
    <div className="px-6 py-6 text-center text-sm text-muted-foreground">
      Made with <span className="text-nyhavn-terracotta">♡</span>
      <span className="mx-2">·</span>
      <span className="font-hand text-lg text-ink">for Sara</span>
    </div>
  </footer>
);