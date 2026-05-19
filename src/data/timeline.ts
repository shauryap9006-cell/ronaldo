export interface Era {
  id: string;
  club: string;
  years: string;
  chapter: number;
  apps: number;
  goals: number;
  assists: number;
  bg: string;
  accent: string;
  theme: "dark" | "light";
  tagline: string;
  quote?: string;
  quoteAuthor?: string;
  images: string[];
  stadium?: string;
  hasTrail?: boolean;
}

export const eras: Era[] = [
  {
    id: "sporting",
    club: "Sporting CP",
    years: "2001 — 2003",
    chapter: 1,
    apps: 31,
    goals: 5,
    assists: 6,
    bg: "#006633",
    accent: "#E8C547",
    theme: "dark",
    tagline: "Where it all began",
    quote: "One performance against Manchester United changed everything.",
    images: [
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-sporting/cr7-sporting-2001-debut.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-sporting/cr7-sporting-2002-action.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-sporting/cr7-sporting-2003-last.jpg`,
    ],
    stadium: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/clubs/stadiums/estadio-alvalade.jpg`,
    hasTrail: true,
  },
  {
    id: "man-utd-1",
    club: "Manchester United",
    years: "2003 — 2009",
    chapter: 2,
    apps: 292,
    goals: 118,
    assists: 69,
    bg: "#C70000",
    accent: "#FFE4E4",
    theme: "dark",
    tagline: "The Red Devil rises",
    quote: "He was the most exciting young player I had ever seen.",
    quoteAuthor: "Sir Alex Ferguson",
    images: [
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-manutd-1/cr7-mu-2003-first-game.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-manutd-1/cr7-mu-2006-action.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-manutd-1/cr7-mu-2007-goal.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-manutd-1/cr7-mu-2008-ucl-trophy.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-manutd-1/cr7-mu-2008-ballon.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-manutd-1/cr7-mu-2008-team.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-manutd-1/cr7-mu-2009-portrait.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-manutd-1/cr7-mu-2009-farewell.jpg`,
    ],
    stadium: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/clubs/stadiums/old-trafford-night.jpg`,
    hasTrail: true,
  },
  {
    id: "real-madrid",
    club: "Real Madrid",
    years: "2009 — 2018",
    chapter: 3,
    apps: 438,
    goals: 450,
    assists: 131,
    bg: "#F8F8F8",
    accent: "#D4AF37",
    theme: "light",
    tagline: "The golden era",
    quote: "I am the best player in history, in the good moments and the bad ones.",
    images: [
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-realmadrid/cr7-rm-2009-unveil.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-realmadrid/cr7-rm-2011-record.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-realmadrid/cr7-rm-2012-copa.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-realmadrid/cr7-rm-2014-ucl-decima.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-realmadrid/cr7-rm-2016-ucl-cardiff.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-realmadrid/cr7-rm-2017-ucl-cardiff.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-realmadrid/cr7-rm-2018-ucl-kyiv.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-realmadrid/cr7-rm-white-kit-portrait.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-realmadrid/cr7-rm-bernabeu-crowd.jpg`,
    ],
    stadium: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/clubs/stadiums/estadio-bernabeu-night.jpg`,
    hasTrail: true,
  },
  {
    id: "juventus",
    club: "Juventus",
    years: "2018 — 2021",
    chapter: 4,
    apps: 134,
    goals: 101,
    assists: 22,
    bg: "#111111",
    accent: "#FFFFFF",
    theme: "dark",
    tagline: "The Italian conquest",
    quote: "First Juventus player to score 100 goals in a single spell.",
    images: [
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-juventus/cr7-juve-2018-unveil.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-juventus/cr7-juve-seriea.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-juventus/cr7-juve-black-kit.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-juventus/cr7-juve-white-kit.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-juventus/cr7-juve-2020-action.jpg`,
    ],
    stadium: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/clubs/stadiums/juventus-allianz-stadium.jpg`,
    hasTrail: false,
  },
  {
    id: "man-utd-2",
    club: "Manchester United",
    years: "2021 — 2022",
    chapter: 5,
    apps: 54,
    goals: 27,
    assists: 3,
    bg: "#8B0000",
    accent: "#CC0000",
    theme: "dark",
    tagline: "The homecoming",
    quote: "27 goals. The world expected more. The end came as it needed to.",
    images: [
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-manutd-2/cr7-mu2-2021-return.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-manutd-2/cr7-mu2-goal.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-manutd-2/cr7-mu2-oldtrafford.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-manutd-2/cr7-mu2-2022-last.jpg`,
    ],
    stadium: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/clubs/stadiums/old-trafford-night.jpg`,
    hasTrail: false,
  },
  {
    id: "al-nassr",
    club: "Al Nassr",
    years: "2023 — Present",
    chapter: 6,
    apps: 75,
    goals: 72,
    assists: 18,
    bg: "#1A1200",
    accent: "#F5B800",
    theme: "dark",
    tagline: "A new kingdom",
    quote: "Not the end. A new chapter.",
    images: [
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-alnassr/cr7-an-2023-unveil.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-alnassr/cr7-an-yellow-kit.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-alnassr/cr7-an-goal.jpg`,
      `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-alnassr/cr7-an-captain.jpg`,
    ],
    stadium: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/clubs/stadiums/mrsool-park-alnassr.jpg`,
    hasTrail: false,
  },
];
