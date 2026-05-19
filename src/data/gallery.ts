export interface GalleryItem {
  id: number;
  src: string;
  caption: string;
  category: string;
  alt: string;
}

const captions = [
  "An unblinking close-up. The stare that sells the myth.",
  "Editorial calm before the noise.",
  "Sporting years, still all promise and appetite.",
  "The first green chapter.",
  "Manchester learning speed and cruelty.",
  "The dribble-heavy Premier League years.",
  "Red shirt, direct route to the net.",
  "Europe conquered in red.",
  "A portrait of arrival.",
  "Treble-year gravity.",
  "The number 7 standing on its own.",
  "Goodbye to the first kingdom.",
  "Madrid unveiling energy.",
  "Record-season force.",
  "Cup-winning swagger in white.",
  "La Decima emotion, magnified.",
  "Cardiff, with the crown already fitted.",
  "Another Champions League night made ordinary.",
  "Kyiv and the final white peak.",
  "Bernabeu-era portraiture.",
  "Turin in grayscale drama.",
  "Serie A habit, machine output.",
  "Black kit, statue-like silhouette.",
  "Juventus action at full extension.",
  "Saudi chapter, new stadium, same volume.",
  "Yellow kit under desert lights.",
  "Another late-career scoring burst.",
  "Lifted above the crowd, eternal theatre.",
  "Portugal moments folded into the legend.",
  "A younger face inside the larger story."
];

export const galleryItems: GalleryItem[] = Array.from({ length: 30 }, (_, index) => ({
  id: index + 1,
  src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/gallery/gallery-${String(index + 1).padStart(3, "0")}.jpg`,
  caption: captions[index],
  category: index < 10 ? "Goals" : index < 18 ? "Trophies" : index < 24 ? "Portraits" : "Portugal",
  alt: `Cristiano Ronaldo gallery image ${index + 1}`
}));
