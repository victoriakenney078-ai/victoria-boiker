export type FrameStyle = "mahogany" | "brass" | "ebonized";

export type ArtworkCategory = "horses" | "portraits" | "scenes";

export type ProvenanceLine = {
  year: string;
  text: string;
};

export type Artwork = {
  id: string;
  title: string;
  artist: string;
  year: string;
  medium: string;
  dimensionsCm: string;
  dimensionsIn: string;
  category: ArtworkCategory;
  price: number;
  textureUrl: string;
  /** Loop MP4 in public/artworks; plays on catalog card hover only */
  hoverVideoUrl?: string;
  frameStyle: FrameStyle;
  aspectRatio: number;
  provenance: ProvenanceLine[];
  condition: string;
  blurb: string;
};

export const artworks: Artwork[] = [
  {
    id: "golden-descent",
    title: "Golden Descent",
    artist: "Victoria Boiker",
    year: "",
    medium: "Acrylic and oil, with gold leaf",
    dimensionsCm: "Vertical canvas",
    dimensionsIn: "",
    category: "horses",
    price: 12800,
    textureUrl: "/artworks/golden-descent.jpg",
    hoverVideoUrl: "/artworks/golden-descent-hover.mp4",
    frameStyle: "mahogany",
    aspectRatio: 692 / 1024,
    provenance: [
      { year: "Studio", text: "Painted by Victoria Boiker. The blue mass is laid in thick strokes over an orange ground, and the gold is leaf, not a printed line." },
      { year: "Gallery", text: "Held by the artist and shown by private appointment." },
    ],
    condition:
      "The impasto is intact and the gold leaf sits on the surface. The drips are part of the painting, not a later accident.",
    blurb: "A blue horse falling through orange, the gold running with it.",
  },
  {
    id: "winged-horse",
    title: "Winged Horse",
    artist: "Victoria Boiker",
    year: "",
    medium: "Acrylic and oil",
    dimensionsCm: "Square canvas",
    dimensionsIn: "",
    category: "horses",
    price: 16900,
    textureUrl: "/artworks/winged-horse.jpg",
    hoverVideoUrl: "/artworks/winged-horse-hover.mp4",
    frameStyle: "ebonized",
    aspectRatio: 980 / 1024,
    provenance: [
      { year: "Studio", text: "Painted by Victoria Boiker. The wing is built from separate blue strokes, and the sun is a second disc behind the raised forelegs." },
      { year: "Gallery", text: "Held by the artist and shown by private appointment." },
    ],
    condition: "The paint is thick and even, with no flaking along the wing or the raised legs.",
    blurb: "A winged horse rearing against a red sun, the body almost a silhouette.",
  },
  {
    id: "green-eye",
    title: "Huan",
    artist: "Victoria Boiker",
    year: "",
    medium: "Acrylic and oil, with gold leaf",
    dimensionsCm: "Vertical canvas",
    dimensionsIn: "",
    category: "portraits",
    price: 4700,
    textureUrl: "/artworks/green-eye.jpg",
    hoverVideoUrl: "/artworks/green-eye-hover.mp4",
    frameStyle: "brass",
    aspectRatio: 533 / 1024,
    provenance: [
      { year: "Studio", text: "Painted by Victoria Boiker. The crackle is drawn into the face, and the gold is leaf on the cheek and the brow." },
      { year: "Gallery", text: "Held by the artist and shown by private appointment." },
    ],
    condition: "The surface is sound. The cracks are painted, not a split in the ground.",
    blurb: "A face split by a green eye and a dark socket, the mouth painted red.",
  },
  {
    id: "horse-and-ships",
    title: "New World",
    artist: "Victoria Boiker",
    year: "",
    medium: "Acrylic and oil",
    dimensionsCm: "Horizontal canvas",
    dimensionsIn: "",
    category: "horses",
    price: 15500,
    textureUrl: "/artworks/horse-and-ships.jpg",
    hoverVideoUrl: "/artworks/horse-and-ships-hover.mp4",
    frameStyle: "mahogany",
    aspectRatio: 809 / 1024,
    provenance: [
      { year: "Studio", text: "Painted by Victoria Boiker. The horse stands on the cliff with a hull across its back, and the smaller ships sit on the water." },
      { year: "Gallery", text: "Held by the artist and shown by private appointment." },
    ],
    condition: "The colour is clear from the orange cliff to the blue of the upper sky. No lifting along the long legs.",
    blurb: "A grey horse on an orange cliff, carrying a ship, with others already at sea.",
  },
  {
    id: "two-faces",
    title: "Two Faces",
    artist: "Victoria Boiker",
    year: "",
    medium: "Acrylic and oil",
    dimensionsCm: "Round canvas",
    dimensionsIn: "",
    category: "portraits",
    price: 9800,
    textureUrl: "/artworks/two-faces.png",
    hoverVideoUrl: "/artworks/two-faces-hover.mp4",
    frameStyle: "ebonized",
    aspectRatio: 1,
    provenance: [
      { year: "Studio", text: "Painted by Victoria Boiker on a round canvas. One face is frontal, the other in profile, and the signature sits in the lower right." },
      { year: "Gallery", text: "Held by the artist and shown by private appointment." },
    ],
    condition: "The round edge is clean. The crackle across both faces is painted into the surface.",
    blurb: "Two faces on one round canvas, flowers in the hair, a profile turned away.",
  },
  {
    id: "the-profile",
    title: "The Profile",
    artist: "Victoria Boiker",
    year: "",
    medium: "Acrylic and oil, with gold leaf",
    dimensionsCm: "Oval canvas",
    dimensionsIn: "",
    category: "portraits",
    price: 5400,
    textureUrl: "/artworks/the-profile.png",
    hoverVideoUrl: "/artworks/the-profile-hover.mp4",
    frameStyle: "brass",
    aspectRatio: 659 / 998,
    provenance: [
      { year: "Studio", text: "Painted by Victoria Boiker on an oval canvas. Gold leaf is set into the brow and the spiral beside the cheek." },
      { year: "Gallery", text: "Held by the artist and shown by private appointment." },
    ],
    condition: "The oval edge is intact. Gold leaf remains seated in the upper passages.",
    blurb: "An oval profile, one eye, a red mouth, and a spiral at the ear.",
  },
  {
    id: "the-walk",
    title: "The Walk",
    artist: "Victoria Boiker",
    year: "",
    medium: "Acrylic and oil",
    dimensionsCm: "Round canvas",
    dimensionsIn: "",
    category: "scenes",
    price: 8460,
    textureUrl: "/artworks/the-walk.png",
    hoverVideoUrl: "/artworks/the-walk-hover.mp4",
    frameStyle: "mahogany",
    aspectRatio: 1,
    provenance: [
      { year: "Studio", text: "Painted by Victoria Boiker on a round canvas. The figure, the dog, and the flowering hedge are built in thick strokes on a mint ground." },
      { year: "Gallery", text: "Held by the artist and shown by private appointment." },
    ],
    condition: "The impasto is even across the round. No losses in the raised paint of the dress or the dog’s coat.",
    blurb: "A woman in a green hat walking a dog in a red coat, on a round mint ground.",
  },
  {
    id: "gold-wings",
    title: "Gold Wings",
    artist: "Victoria Boiker",
    year: "",
    medium: "Acrylic and oil, with gold leaf",
    dimensionsCm: "Square canvas",
    dimensionsIn: "",
    category: "horses",
    price: 15200,
    textureUrl: "/artworks/gold-wings.jpg",
    frameStyle: "ebonized",
    aspectRatio: 1012 / 1024,
    provenance: [
      { year: "Studio", text: "Painted by Victoria Boiker. The wings are cream and gold leaf over a teal body, and a small sun sits above the neck." },
      { year: "Gallery", text: "Held by the artist and shown by private appointment." },
    ],
    condition: "The gold leaf is seated on the wings and in the dark ground. The scattered flakes are part of the painting.",
    blurb: "A teal horse with gold-leaf wings, a small sun set above the neck.",
  },
  {
    id: "blue-eye",
    title: "Bernando",
    artist: "Victoria Boiker",
    year: "",
    medium: "Acrylic and oil, with gold leaf",
    dimensionsCm: "Vertical canvas",
    dimensionsIn: "",
    category: "portraits",
    price: 6200,
    textureUrl: "/artworks/blue-eye.jpg",
    frameStyle: "brass",
    aspectRatio: 736 / 1024,
    provenance: [
      { year: "Studio", text: "Painted by Victoria Boiker. The crackle is drawn across the face, and gold leaf is set into the breaks around a single blue eye." },
      { year: "Gallery", text: "Held by the artist and shown by private appointment." },
    ],
    condition: "The cracks are painted. The gold leaf on the brow and the cheek remains seated.",
    blurb: "A blue eye in a cracked face, gold leaf set into the breaks.",
  },
  {
    id: "solar-bull",
    title: "The Solar Bull",
    artist: "Victoria Boiker",
    year: "",
    medium: "Acrylic and oil, with gold leaf",
    dimensionsCm: "Vertical canvas",
    dimensionsIn: "",
    category: "scenes",
    price: 11800,
    textureUrl: "/artworks/solar-bull.jpg",
    frameStyle: "mahogany",
    aspectRatio: 909 / 1024,
    provenance: [
      { year: "Studio", text: "Painted by Victoria Boiker. A bull-headed figure sits on a throne. The disc above the horns is gold leaf, and ankhs are cut into the chair." },
      { year: "Gallery", text: "Held by the artist and shown by private appointment." },
    ],
    condition: "The gold of the disc is intact. The inscription along the base is painted into the surface.",
    blurb: "A bull-headed figure seated under a gold disc, ankhs cut into the throne.",
  },
  {
    id: "the-crane",
    title: "The Crane",
    artist: "Victoria Boiker",
    year: "",
    medium: "Acrylic and oil",
    dimensionsCm: "Horizontal canvas",
    dimensionsIn: "",
    category: "horses",
    price: 8900,
    textureUrl: "/artworks/the-crane.jpg",
    frameStyle: "brass",
    aspectRatio: 1024 / 725,
    provenance: [
      { year: "Studio", text: "Painted by Victoria Boiker. White horses are laid in loose strokes beside a crane with open wings, and the signature sits in the lower right." },
      { year: "Gallery", text: "Held by the artist and shown by private appointment." },
    ],
    condition: "The washes are even. No lifting in the dark wing feathers or the horses’ muzzles.",
    blurb: "White horses gathered beside a crane with its wings open.",
  },
];

export function formatDimensions(work: Artwork) {
  if (!work.dimensionsIn) return work.dimensionsCm;
  return `${work.dimensionsCm} (${work.dimensionsIn})`;
}

export function getArtwork(id: string) {
  return artworks.find((work) => work.id === id) ?? null;
}
