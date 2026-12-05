
const IMAGE = "/images";

export const experiences = [
  {
    id: 1,
    title: "Beach & Island Escapes",
    slug: "beach-island-escapes",
    category: "Beaches",
    description:
      "Relax on pristine beaches, discover turquoise lagoons and enjoy beautiful tropical island escapes.",
    image: `${IMAGE}/Goa-beach.webp`,
    destinations: ["Goa", "Andaman", "Maldives", "Bali", "Thailand"],
    featured: true,
  },
  {
    id: 2,
    title: "Adventure & Wildlife",
    slug: "adventure-wildlife",
    category: "Adventure",
    description:
      "Discover thrilling outdoor adventures, wildlife encounters and unforgettable journeys into nature.",
    image: `${IMAGE}/Safari.webp`,
    destinations: ["Rajasthan", "Kerala", "Andaman", "Thailand", "Bali"],
    featured: true,
  },
  {
    id: 3,
    title: "Family Holidays",
    slug: "family-holidays",
    category: "Family",
    description:
      "Create unforgettable family memories with exciting attractions and thoughtfully planned holidays.",
    image: `${IMAGE}/Family.webp`,
    destinations: ["Singapore", "Dubai", "Switzerland", "Italy", "Kerala"],
    featured: true,
  },
  {
    id: 4,
    title: "Cultural Experiences",
    slug: "cultural-experiences",
    category: "Culture",
    description:
      "Experience local traditions, heritage architecture, authentic cuisine and vibrant cultures.",
    image: `${IMAGE}/Rajasthan-tradition.webp`,
    destinations: ["Rajasthan", "Japan", "Italy", "Kerala", "Thailand"],
    featured: true,
  },
  {
    id: 5,
    title: "Luxury Stays",
    slug: "luxury-stays",
    category: "Luxury",
    description:
      "Enjoy beautiful resorts, premium accommodations and extraordinary holiday experiences.",
    image: `${IMAGE}/Maldives.webp`,
    destinations: ["Maldives", "Switzerland", "Dubai", "Bali", "Italy"],
    featured: true,
  },
  {
    id: 6,
    title: "Nature & Mountains",
    slug: "nature-mountains",
    category: "Nature",
    description:
      "Escape into peaceful valleys, scenic mountain landscapes and breathtaking natural surroundings.",
    image: `${IMAGE}/Himalaya.webp`,
    destinations: ["Kashmir", "Himachal Pradesh", "Switzerland", "Kerala"],
    featured: true,
  },
  {
    id: 7,
    title: "Water Adventures",
    slug: "water-adventures",
    category: "Adventure",
    description:
      "Explore underwater worlds, discover colourful marine life and enjoy exciting water activities.",
    image: `${IMAGE}/Andaman-adventure.webp`,
    destinations: ["Andaman", "Maldives", "Thailand", "Bali"],
    featured: true,
  },
  {
    id: 8,
    title: "City Exploration",
    slug: "city-exploration",
    category: "City",
    description:
      "Discover iconic landmarks, vibrant streets, modern attractions and fascinating city life.",
    image: `${IMAGE}/Dubai.webp`,
    destinations: ["Dubai", "Singapore", "Tokyo", "Italy"],
    featured: true,
  },
];

// Experience categories for filters
export const experienceCategories = [
  "All",
  "Beaches",
  "Adventure",
  "Family",
  "Culture",
  "Luxury",
  "Nature",
  "City",
];

// Get featured experiences
export const getFeaturedExperiences = () =>
  experiences.filter((experience) => experience.featured);

// Get experiences by category
export const getExperiencesByCategory = (category) => {
  if (!category || category === "All") {
    return experiences;
  }

  return experiences.filter(
    (experience) => experience.category === category
  );
};

// Get experience using URL slug
export const getExperienceBySlug = (slug) =>
  experiences.find((experience) => experience.slug === slug);

// Search experiences
export const searchExperiences = (query) => {
  const value = query.toLowerCase().trim();

  return experiences.filter(
    (experience) =>
      experience.title.toLowerCase().includes(value) ||
      experience.description.toLowerCase().includes(value) ||
      experience.destinations.some((destination) =>
        destination.toLowerCase().includes(value)
      )
  );
};

export default experiences;
