export type TrophyCategory =
  | "champions-league"
  | "domestic-league"
  | "domestic-cup"
  | "ballon-dor"
  | "international"
  | "super-cup"
  | "club-world-cup";

export interface Trophy {
  id: number;
  name: string;
  shortName: string;
  year: number;
  club: string;
  competition: string;
  image: string;
  category: TrophyCategory;
}

const img = {
  pl: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/trophies/premier-league/pl-trophy-generic.jpg`,
  leagueCup: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/trophies/premier-league/pl-trophy-generic.jpg`,
  faCup: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/trophies/fa-cup/facup-trophy-generic.jpg`,
  ucl: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/trophies/champions-league/ucl-trophy-generic.jpg`,
  ballon: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/trophies/ballon-dor/ballon-dor-alt.jpg`,
  ballonAlt: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/trophies/ballon-dor/ballon-dor-alt.jpg`,
  copa: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/trophies/copa-del-rey/copa-del-rey.jpg`,
  liga: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/trophies/la-liga/la-liga.jpg`,
  serieA: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/trophies/serie-a/serie-a-generic.jpg`,
  clubWorldCup: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/trophies/champions-league/ucl-trophy-generic.jpg`,
  super: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/trophies/community-shield/community shield.jpg`,
  euro: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-portugal/cr7-pt-euros2016-trophy.jpg`,
  nations: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ronaldo/era-portugal/cr7-pt-world-record-goal.jpg`
};

export const trophies: Trophy[] = [
  { id: 1, name: "FA Cup", shortName: "FA Cup", year: 2004, club: "Manchester United", competition: "Domestic Cup", image: img.faCup, category: "domestic-cup" },
  { id: 2, name: "League Cup", shortName: "League Cup", year: 2006, club: "Manchester United", competition: "Domestic Cup", image: img.leagueCup, category: "domestic-cup" },
  { id: 3, name: "Premier League", shortName: "PL", year: 2007, club: "Manchester United", competition: "Domestic League", image: img.pl, category: "domestic-league" },
  { id: 4, name: "Community Shield", shortName: "Shield", year: 2007, club: "Manchester United", competition: "Super Cup", image: img.super, category: "super-cup" },
  { id: 5, name: "Premier League", shortName: "PL", year: 2008, club: "Manchester United", competition: "Domestic League", image: img.pl, category: "domestic-league" },
  { id: 6, name: "UEFA Champions League", shortName: "UCL", year: 2008, club: "Manchester United", competition: "Club", image: img.ucl, category: "champions-league" },
  { id: 7, name: "FIFA Club World Cup", shortName: "CWC", year: 2008, club: "Manchester United", competition: "Club", image: img.clubWorldCup, category: "club-world-cup" },
  { id: 8, name: "Ballon d'Or", shortName: "BdO", year: 2008, club: "Individual", competition: "Individual", image: img.ballon, category: "ballon-dor" },
  { id: 9, name: "Community Shield", shortName: "Shield", year: 2008, club: "Manchester United", competition: "Super Cup", image: img.super, category: "super-cup" },
  { id: 10, name: "Premier League", shortName: "PL", year: 2009, club: "Manchester United", competition: "Domestic League", image: img.pl, category: "domestic-league" },
  { id: 11, name: "League Cup", shortName: "League Cup", year: 2009, club: "Manchester United", competition: "Domestic Cup", image: img.leagueCup, category: "domestic-cup" },
  { id: 12, name: "Copa del Rey", shortName: "Copa", year: 2011, club: "Real Madrid", competition: "Domestic Cup", image: img.copa, category: "domestic-cup" },
  { id: 13, name: "La Liga", shortName: "La Liga", year: 2012, club: "Real Madrid", competition: "Domestic League", image: img.liga, category: "domestic-league" },
  { id: 14, name: "Supercopa de Espana", shortName: "Supercopa", year: 2012, club: "Real Madrid", competition: "Super Cup", image: img.super, category: "super-cup" },
  { id: 15, name: "Ballon d'Or", shortName: "BdO", year: 2013, club: "Individual", competition: "Individual", image: img.ballonAlt, category: "ballon-dor" },
  { id: 16, name: "Copa del Rey", shortName: "Copa", year: 2014, club: "Real Madrid", competition: "Domestic Cup", image: img.copa, category: "domestic-cup" },
  { id: 17, name: "UEFA Champions League", shortName: "UCL", year: 2014, club: "Real Madrid", competition: "Club", image: img.ucl, category: "champions-league" },
  { id: 18, name: "UEFA Super Cup", shortName: "Super Cup", year: 2014, club: "Real Madrid", competition: "Super Cup", image: img.super, category: "super-cup" },
  { id: 19, name: "FIFA Club World Cup", shortName: "CWC", year: 2014, club: "Real Madrid", competition: "Club", image: img.clubWorldCup, category: "club-world-cup" },
  { id: 20, name: "Ballon d'Or", shortName: "BdO", year: 2014, club: "Individual", competition: "Individual", image: img.ballon, category: "ballon-dor" },
  { id: 21, name: "UEFA Champions League", shortName: "UCL", year: 2016, club: "Real Madrid", competition: "Club", image: img.ucl, category: "champions-league" },
  { id: 22, name: "UEFA Super Cup", shortName: "Super Cup", year: 2016, club: "Real Madrid", competition: "Super Cup", image: img.super, category: "super-cup" },
  { id: 23, name: "FIFA Club World Cup", shortName: "CWC", year: 2016, club: "Real Madrid", competition: "Club", image: img.clubWorldCup, category: "club-world-cup" },
  { id: 24, name: "Ballon d'Or", shortName: "BdO", year: 2016, club: "Individual", competition: "Individual", image: img.ballon, category: "ballon-dor" },
  { id: 25, name: "La Liga", shortName: "La Liga", year: 2017, club: "Real Madrid", competition: "Domestic League", image: img.liga, category: "domestic-league" },
  { id: 26, name: "UEFA Champions League", shortName: "UCL", year: 2017, club: "Real Madrid", competition: "Club", image: img.ucl, category: "champions-league" },
  { id: 27, name: "UEFA Super Cup", shortName: "Super Cup", year: 2017, club: "Real Madrid", competition: "Super Cup", image: img.super, category: "super-cup" },
  { id: 28, name: "Supercopa de Espana", shortName: "Supercopa", year: 2017, club: "Real Madrid", competition: "Super Cup", image: img.super, category: "super-cup" },
  { id: 29, name: "FIFA Club World Cup", shortName: "CWC", year: 2017, club: "Real Madrid", competition: "Club", image: img.clubWorldCup, category: "club-world-cup" },
  { id: 30, name: "Ballon d'Or", shortName: "BdO", year: 2017, club: "Individual", competition: "Individual", image: img.ballon, category: "ballon-dor" },
  { id: 31, name: "UEFA Champions League", shortName: "UCL", year: 2018, club: "Real Madrid", competition: "Club", image: img.ucl, category: "champions-league" },
  { id: 32, name: "Serie A", shortName: "Serie A", year: 2019, club: "Juventus", competition: "Domestic League", image: img.serieA, category: "domestic-league" },
  { id: 33, name: "Supercoppa Italiana", shortName: "Supercoppa", year: 2018, club: "Juventus", competition: "Super Cup", image: img.super, category: "super-cup" },
  { id: 34, name: "Serie A", shortName: "Serie A", year: 2020, club: "Juventus", competition: "Domestic League", image: img.serieA, category: "domestic-league" },
  { id: 35, name: "Coppa Italia", shortName: "Coppa", year: 2021, club: "Juventus", competition: "Domestic Cup", image: img.copa, category: "domestic-cup" },
  { id: 36, name: "Supercoppa Italiana", shortName: "Supercoppa", year: 2021, club: "Juventus", competition: "Super Cup", image: img.super, category: "super-cup" },
  { id: 37, name: "UEFA European Championship", shortName: "EURO", year: 2016, club: "Portugal", competition: "International", image: img.euro, category: "international" },
  { id: 38, name: "UEFA Nations League", shortName: "UNL", year: 2019, club: "Portugal", competition: "International", image: img.nations, category: "international" }
];
