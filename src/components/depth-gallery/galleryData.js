const prefix = typeof process !== 'undefined' ? process.env.NEXT_PUBLIC_BASE_PATH || '' : '';

const TROPHY_DATA = [
  {
    src: `${prefix}/images/trophies/champions-league/ucl-trophy-generic.jpg`,
    name: "UEFA Champions League",
    subtitle: "5× Winner · 2008 · 2014 · 2016 · 2017 · 2018",
    accentColor: "#1B3A6B",
    pms: "UCL CHAMPION",
  },
  {
    src: `${prefix}/images/trophies/ballon-dor/ballon-dor-alt.jpg`,
    name: "Ballon d'Or",
    subtitle: "5× Winner · 2008 · 2013 · 2014 · 2016 · 2017",
    accentColor: "#C9A84C",
    pms: "BALLON D'OR",
  },
  {
    src: `${prefix}/images/trophies/euros-2016/euros.jpg`,
    name: "UEFA Euro 2016",
    subtitle: "Portugal · Champion · Paris Final",
    accentColor: "#006600",
    pms: "EURO CHAMPION",
  },
  {
    src: `${prefix}/images/trophies/premier-league/pl-trophy-generic.jpg`,
    name: "Premier League",
    subtitle: "3× Winner · 2003 · 2007 · 2008",
    accentColor: "#3D195B",
    pms: "PL CHAMPION",
  },
  {
    src: `${prefix}/images/trophies/la-liga/la-liga.jpg`,
    name: "La Liga",
    subtitle: "2× Winner · 2012 · 2017",
    accentColor: "#C60B1E",
    pms: "LA LIGA WINNER",
  },
  {
    src: `${prefix}/images/trophies/serie-a/serie-a-generic.jpg`,
    name: "Serie A",
    subtitle: "2× Winner · 2019 · 2020",
    accentColor: "#003580",
    pms: "SCUDETTO",
  },
  {
    src: `${prefix}/images/trophies/nations-league/nations-leauge.jpg`,
    name: "UEFA Nations League",
    subtitle: "2× Winner · 2019 · 2025",
    accentColor: "#004494",
    pms: "NATIONS LEAGUE",
  },
  {
    src: `${prefix}/images/trophies/fa-cup/fa-cup.jpg`,
    name: "FA Cup",
    subtitle: "Winner · 2003–04 Season",
    accentColor: "#C8102E",
    pms: "FA CUP WINNER",
  },
  {
    src: `${prefix}/images/trophies/copa-del-rey/copa-del-rey.jpg`,
    name: "Copa del Rey",
    subtitle: "Winner · 2014 · Real Madrid",
    accentColor: "#AA151B",
    pms: "COPA DEL REY",
  },
  {
    src: `${prefix}/images/trophies/community-shield/community_shield.jpg`,
    name: "Community Shield",
    subtitle: "Winner · 2007 · Manchester United",
    accentColor: "#C9A84C",
    pms: "COMM. SHIELD",
  },
];

const galleryPlaneData = TROPHY_DATA.map((trophy, i) => {
  const isLeft = i % 2 === 0;
  return {
    fallbackColor: trophy.accentColor,
    accentColor: trophy.accentColor,
    textureSrc: trophy.src,
    position: { x: isLeft ? -0.8 : 0.8, y: 0 },
    backgroundColor: "#FBE8CD",
    blob1Color: "#FFD56D",
    blob2Color: "#5D816A",
    label: {
      word: trophy.name,
      pms: trophy.pms,
      color: "#111111",
      subtitle: trophy.subtitle,
    },
  };
});

export { galleryPlaneData };
