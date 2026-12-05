
const IMAGE = "/images";

export const destinations = [
  {
    id: 1,
    name: "Kashmir",
    slug: "kashmir",
    country: "India",
    category: "Domestic",
    description: "Discover breathtaking valleys, snow-covered mountains and peaceful lakes.",
    cover: `${IMAGE}/Kashmir.webp`,
    gallery: [],
    culture: null,
    food: null,
  },
  {
    id: 2,
    name: "Kerala",
    slug: "kerala",
    country: "India",
    category: "Domestic",
    description: "Experience tranquil backwaters, lush greenery and beautiful coastal escapes.",
    cover: `${IMAGE}/Kerala-1.webp`,
    gallery: [
      `${IMAGE}/Kerala-1.webp`,
      `${IMAGE}/Kerala-2.webp`,
    ],
    culture: null,
    food: `${IMAGE}/Kerala-food.webp`,
  },
  {
    id: 3,
    name: "Rajasthan",
    slug: "rajasthan",
    country: "India",
    category: "Domestic",
    description: "Explore royal palaces, colourful traditions and magnificent desert landscapes.",
    cover: `${IMAGE}/Rajasthan.webp`,
    gallery: [
      `${IMAGE}/Jaipur.webp`,
      `${IMAGE}/Udaipur.webp`,
    ],
    culture: `${IMAGE}/Rajasthan-tradition.webp`,
    food: `${IMAGE}/Rajasthan-food.webp`,
  },
  {
    id: 4,
    name: "Goa",
    slug: "goa",
    country: "India",
    category: "Domestic",
    description: "Enjoy tropical beaches, coastal adventures and vibrant local culture.",
    cover: `${IMAGE}/Goa.webp`,
    gallery: [
      `${IMAGE}/Goa-1.webp`,
      `${IMAGE}/Goa-2.webp`,
      `${IMAGE}/Goa-beach.webp`,
    ],
    culture: `${IMAGE}/Goa-tradition.webp`,
    food: `${IMAGE}/Goa-food.webp`,
  },
  {
    id: 5,
    name: "Himachal Pradesh",
    slug: "himachal-pradesh",
    country: "India",
    category: "Domestic",
    description: "Escape into mountain villages, scenic valleys and Himalayan beauty.",
    cover: `${IMAGE}/Himalaya.webp`,
    gallery: [
      `${IMAGE}/Himachal-1.webp`,
      `${IMAGE}/Himachal-2.webp`,
    ],
    culture: `${IMAGE}/Himachal-tradition.webp`,
    food: `${IMAGE}/Himachal-food.webp`,
  },
  {
    id: 6,
    name: "Andaman",
    slug: "andaman",
    country: "India",
    category: "Domestic",
    description: "Discover turquoise waters, tropical islands and incredible underwater adventures.",
    cover: `${IMAGE}/andaman.webp`,
    gallery: [
      `${IMAGE}/Andaman-1.webp`,
      `${IMAGE}/Andaman-2.webp`,
    ],
    culture: `${IMAGE}/Andaman-tradition.webp`,
    food: `${IMAGE}/Andaman-food.webp`,
    adventure: `${IMAGE}/Andaman-adventure.webp`,
  },
  {
    id: 7,
    name: "Maldives",
    slug: "maldives",
    country: "Maldives",
    category: "International",
    description: "Experience luxurious overwater villas and crystal-clear tropical lagoons.",
    cover: `${IMAGE}/Maldives.webp`,
    gallery: [
      `${IMAGE}/Maldives-1.webp`,
    ],
    culture: `${IMAGE}/Maldiv-tradition.webp`,
    food: `${IMAGE}/Maldiv-food.webp`,
  },
  {
    id: 8,
    name: "Bali",
    slug: "bali",
    country: "Indonesia",
    category: "International",
    description: "Explore tropical beaches, beautiful temples and lush island landscapes.",
    cover: `${IMAGE}/Bali.webp`,
    gallery: [
      `${IMAGE}/Bali-1.webp`,
      `${IMAGE}/Bali-2.webp`,
    ],
    culture: `${IMAGE}/Bali-tradition.webp`,
    food: `${IMAGE}/Bali-food.webp`,
  },
  {
    id: 9,
    name: "Switzerland",
    slug: "switzerland",
    country: "Switzerland",
    category: "International",
    description: "Discover alpine villages, breathtaking lakes and snow-capped mountain scenery.",
    cover: `${IMAGE}/Swiss.webp`,
    gallery: [
      `${IMAGE}/Swiss-1.webp`,
      `${IMAGE}/Swiss-2.webp`,
    ],
    culture: `${IMAGE}/Swiss-tradition.webp`,
    food: `${IMAGE}/Swiss-food.webp`,
  },
  {
    id: 10,
    name: "Dubai",
    slug: "dubai",
    country: "UAE",
    category: "International",
    description: "Experience iconic architecture, desert adventures and extraordinary luxury.",
    cover: `${IMAGE}/Dubai.webp`,
    gallery: [
      `${IMAGE}/Dubai-1.webp`,
    ],
    culture: `${IMAGE}/Dubai-tradition.webp`,
    food: `${IMAGE}/Dubai-food.webp`,
  },
  {
    id: 11,
    name: "Thailand",
    slug: "thailand",
    country: "Thailand",
    category: "International",
    description: "Explore tropical islands, turquoise bays and vibrant Thai culture.",
    cover: `${IMAGE}/Thailand.webp`,
    gallery: [
      `${IMAGE}/Thai-1.webp`,
      `${IMAGE}/Thai-2.webp`,
    ],
    culture: `${IMAGE}/Thai-tradition.webp`,
    food: `${IMAGE}/Thai-food.webp`,
  },
  {
    id: 12,
    name: "Singapore",
    slug: "singapore",
    country: "Singapore",
    category: "International",
    description: "Discover futuristic attractions, beautiful gardens and exciting city experiences.",
    cover: `${IMAGE}/Singapore.webp`,
    gallery: [
      `${IMAGE}/Singapore-1.webp`,
    ],
    culture: null,
    food: `${IMAGE}/Singapore-food.webp`,
  },
  {
    id: 13,
    name: "Japan",
    slug: "japan",
    country: "Japan",
    category: "International",
    description: "Experience ancient traditions, modern cities and unforgettable Japanese culture.",
    cover: `${IMAGE}/Japan.webp`,
    gallery: [
      `${IMAGE}/Japan-1.webp`,
      `${IMAGE}/Japan-2.webp`,
      `${IMAGE}/Japan-3.webp`,
      `${IMAGE}/Tokyo.webp`,
    ],
    culture: null,
    food: `${IMAGE}/Japan-food.webp`,
  },
  {
    id: 14,
    name: "Italy",
    slug: "italy",
    country: "Italy",
    category: "International",
    description: "Explore romantic canals, historic architecture and authentic Italian experiences.",
    cover: `${IMAGE}/Italy-1.webp`,
    gallery: [
      `${IMAGE}/Italy-1.webp`,
      `${IMAGE}/Italy-2.webp`,
    ],
    culture: `${IMAGE}/Italy-tradition.webp`,
    food: `${IMAGE}/Italy-food.webp`,
  },
];

// Find destination using URL slug
export const getDestinationBySlug = (slug) =>
  destinations.find((destination) => destination.slug === slug);

// Domestic destinations
export const getDomesticDestinations = () =>
  destinations.filter((destination) => destination.category === "Domestic");

// International destinations
export const getInternationalDestinations = () =>
  destinations.filter((destination) => destination.category === "International");

// Find destinations by search
export const searchDestinations = (query) => {
  const value = query.toLowerCase().trim();

  return destinations.filter(
    (destination) =>
      destination.name.toLowerCase().includes(value) ||
      destination.country.toLowerCase().includes(value)
  );
};

export default destinations;
