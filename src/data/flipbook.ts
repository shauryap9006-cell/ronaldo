export interface FlipbookPage {
  id: number;
  title: string;
  kicker: string;
  body: string;
  image: string;
  accent: string;
}

export const flipbookPages: FlipbookPage[] = [
  {
    id: 1,
    title: "The CR7 Story",
    kicker: "Cover",
    body: "A timeline told through pressure, reinvention, and outrageous output.",
    image: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/hero/cr7-hero-portrait-alt.jpg`,
    accent: "#C9A84C"
  },
  {
    id: 2,
    title: "Madeira",
    kicker: "Roots",
    body: "From Funchal to belief before fame. Before the records, there was ambition sharpened by distance.",
    image: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-sporting/cr7-sporting-2003-last.jpg`,
    accent: "#FFCC00"
  },
  {
    id: 3,
    title: "Sporting CP",
    kicker: "Beginning",
    body: "The first badge, the first noise, the first glimpse of the imbalance he could create against grown men.",
    image: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-sporting/cr7-sporting-2001-debut.jpg`,
    accent: "#7BE26A"
  },
  {
    id: 4,
    title: "Manchester Arrives",
    kicker: "2003",
    body: "Stepovers, pace, impatience, then precision. A teenager turned into a Ballon d'Or winner in public.",
    image: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-manutd-1/cr7-mu-2003-first-game.jpg`,
    accent: "#FF5A5A"
  },
  {
    id: 5,
    title: "Moscow 2008",
    kicker: "Europe",
    body: "The first summit. Champions League winner, global icon, and suddenly the measure for every attacking prospect.",
    image: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-manutd-1/cr7-mu-2008-team.jpg`,
    accent: "#C9A84C"
  },
  {
    id: 6,
    title: "Madrid",
    kicker: "White Hot",
    body: "What followed in Spain was not just greatness. It was a nine-year distortion of what scoring could look like.",
    image: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-realmadrid/cr7-rm-2009-unveil.jpg`,
    accent: "#D4AF37"
  },
  {
    id: 7,
    title: "The Peak",
    kicker: "2014-2018",
    body: "Knockout rounds, finals, title races, impossible shot volume. His prime was a permanent argument won on tape.",
    image: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-realmadrid/cr7-rm-2016-ucl-cardiff.jpg`,
    accent: "#C9A84C"
  },
  {
    id: 8,
    title: "Five Ballons",
    kicker: "Individual",
    body: "Recognition followed the numbers, but the mythology came from the relentlessness behind them.",
    image: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/trophies/ballon-dor/ballon-dor-generic.jpg`,
    accent: "#F2CB4D"
  },
  {
    id: 9,
    title: "Turin",
    kicker: "Reinvention",
    body: "Italy asked for economy and timing. He answered with another century of goals and a different kind of gravity.",
    image: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-juventus/cr7-juve-black-kit.jpg`,
    accent: "#FFFFFF"
  },
  {
    id: 10,
    title: "Portugal",
    kicker: "Captain",
    body: "The country chapter carried its own weight. A record cap-holder, a record scorer, and a leader who finally lifted silver.",
    image: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-portugal/cr7-pt-euros2016-trophy.jpg`,
    accent: "#CC0000"
  },
  {
    id: 11,
    title: "Legacy",
    kicker: "Still counting",
    body: "The last pages are not silent. They are still being written in goals, in records, and in arguments he has already outlived.",
    image: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-alnassr/cr7-an-goal.jpg`,
    accent: "#F5B800"
  }
];
