export type Message = {
  from: string;
  text: string;
  color: "mustard" | "terracotta" | "sage" | "blue" | "blush";
  lang?: "da" | "en";
};

export const messages: Message[] = [
  {
    from: "Nida",
    text: "Belated happy birthday Sara! I hope your day was filled with cake, laughter, and all the good things.",
    color: "mustard",
  },
  {
    from: "Debarati",
    text: "Happy belated birthday, Sara! Wishing you a year ahead filled with happiness, success, love, and beautiful moments ♡",
    color: "blush",
  },
  {
    from: "Christian",
    text: "Dear Sara, I hope you had a wonderful birthday — and thank you for the weather, which has been amazing ever since. You must have done something extra special this year! 😊",
    color: "sage",
  },
  {
    from: "Jacob",
    text: "Stort tillykke med dagen, håber du bliver godt fejret!\n— mh Jacob",
    color: "blue",
    lang: "da",
  },
  {
    from: "Sherlie",
    text: "Saraaa, happiest birthday to you. I wish you plenty of joy, great health & happiness. You're gonna rock it! ♡",
    color: "terracotta",
  },
];