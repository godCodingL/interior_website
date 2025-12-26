import { Project, Testimonial, LocationData } from "./types";

export const COLORS = {
  GOLD: "#D4AF37",
  DARK_GOLD: "#AA771C",
  RICH_BLACK: "#050505",
  MARBLE: "#F5F5F5",
};

// Added specific features to the project type (extending internally for the Rotunda page)
// Added 'as const' to ensure 'status' values are treated as literal types compatible with Project interface
export const ROYAL_TEMPLATES = [
  {
    id: "T1",
    name: "The Ivory Suite",
    location: "Gurugram",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200",
    features: [
      "Italian Statuario Marble",
      "Smart Home Integration",
      "Bespoke Lighting",
    ],
    status: "Complete",
  },
  {
    id: "T2",
    name: "Golden Crest Villa",
    location: "Sonipat",
    image:
      "https://instagram.fdel12-1.fna.fbcdn.net/v/t51.82787-15/582608388_18554041384028877_6692915105455686742_n.jpg?stp=dst-jpg_e35_p640x640_sh0.08_tt6&_nc_cat=100&ig_cache_key=MzU5MzYzMjE0MjQ2ODIxMjA3Mg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwODB4MTkyMC5zZHIuQzMifQ%3D%3D&_nc_ohc=t371eKcX6QcQ7kNvwG9MJpx&_nc_oc=AdkhYI7z_DEhsaf75zdisCiKSwUjMoM49DOi9VI3D7Ki_67nGBr47HrKgwXaLPJPw0w&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fdel12-1.fna&_nc_gid=KLIFRZ2CcGtEdSDYR_PQsA&oh=00_AfmHi5GU7UeQAFwvOnrUBQfXtDS1MxEoc2C3LLPH4uuZWw&oe=69548214",
    features: [
      "Double-Height Ceilings",
      "Private Zen Garden",
      "Gold Leaf Accents",
    ],
    status: "Upcoming",
  },
  {
    id: "T3",
    name: "The Marble Monolith",
    location: "Delhi",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
    features: [
      "Monolithic Architecture",
      "Chef’s Gourmet Kitchen",
      "Climate Controlled Atrium",
    ],
    status: "Under Construction",
  },
  {
    id: "T4",
    name: "Royal Courtyard",
    location: "Sonipat",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200",
    features: [
      "Traditional Jaali Work",
      "Central Water Feature",
      "Acoustic Insulation",
    ],
    status: "Complete",
  },
  {
    id: "T5",
    name: "Sky Palace Penthouse",
    location: "Gurugram",
    image:
      "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=1200",
    features: [
      "360° Skyline Views",
      "Private Infinity Pool",
      "Helipad Connectivity",
    ],
    status: "Upcoming",
  },
] as const;

// Explicitly mapping properties to satisfy Project interface and avoid excess property issues
export const PROJECTS: Project[] = ROYAL_TEMPLATES.map((t) => ({
  id: t.id,
  name: t.name,
  location: t.location,
  image: t.image,
  description: t.features.join(", "),
  status: t.status,
  category: "Residential",
}));

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    author: "Rajesh Malhotra",
    role: "CEO, Malhotra Group",
    content:
      "Ameva Infra doesn't just build houses; they build legacies. The attention to detail is truly royal.",
    rating: 5,
  },
  {
    id: "2",
    author: "Sarah Jenkins",
    role: "Expatriate Investor",
    content:
      "Finding such architectural brilliance in the NCR region was a surprise. Their virtual tour technology made buying from abroad seamless.",
    rating: 5,
  },
];

export const LOCATIONS: LocationData[] = [
  { name: "Gurugram", coords: [2, 0, 0], projectsCount: 15 },
  { name: "Delhi", coords: [-1, 0, 2], projectsCount: 8 },
  { name: "Sonipat", coords: [3, 0, -2], projectsCount: 12 },
  { name: "Noida", coords: [-2, 0, -1], projectsCount: 6 },
];
