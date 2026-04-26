// ─── Photography Data ──────────────────────────────────────────────────────────
// Edit this file to add photos to the "Through My Lens" section.
// Replace placeholder images with real ones in /public/photos/.

export type Photo = {
  id: string;
  src: string;       // path relative to /public, e.g. "/photos/istanbul.jpg"
  alt: string;
  location: string;
  date: string;      // displayed as-is, e.g. "March 2025"
  note: string;      // short caption shown on hover
  rotation: number;  // slight tilt in degrees, e.g. -2 or 3
};

export const photos: Photo[] = [
  {
    id: "photo-1",
    src: "/photos/placeholder-1.svg",
    alt: "A quiet morning street",
    location: "Hamburg, Germany",
    date: "March 2025",
    note: "Early morning walk before lab. The city feels like a different world at 7am.",
    rotation: -2,
  },
  {
    id: "photo-2",
    src: "/photos/placeholder-2.svg",
    alt: "Rooftop view at sunset",
    location: "Istanbul, Türkiye",
    date: "July 2024",
    note: "Home. The Bosphorus at golden hour never gets old.",
    rotation: 2,
  },
  {
    id: "photo-3",
    src: "/photos/placeholder-3.svg",
    alt: "FPGA board close-up",
    location: "Lab, University",
    date: "October 2024",
    note: "The Nexys A7 mid-synthesis. Hardware feels honest — it either works or it doesn't.",
    rotation: -1,
  },
  {
    id: "photo-4",
    src: "/photos/placeholder-4.svg",
    alt: "Coffee and notebook",
    location: "Favourite Café",
    date: "January 2025",
    note: "Sketching circuit ideas before turning them into schematics.",
    rotation: 3,
  },
  {
    id: "photo-5",
    src: "/photos/placeholder-5.svg",
    alt: "Airport runway at dusk",
    location: "In transit",
    date: "August 2024",
    note: "Aviation fascinates me. There's so much embedded technology in those lights alone.",
    rotation: -3,
  },
  {
    id: "photo-6",
    src: "/photos/placeholder-6.svg",
    alt: "Soldering station",
    location: "Workshop",
    date: "November 2024",
    note: "PCB assembly session for the Class D amplifier prototype.",
    rotation: 1,
  },
];
