export type BrandTheme = {
  id: string;
  name: string;
  tagline: string;
  primaryColor: string;
  secondaryColor: string;
  bgVideo: string;
  features: string[];
};

export const brandThemes: Record<string, BrandTheme> = {
  "misbah-kunafa": {
    id: "misbah-kunafa",
    name: "Misbah Kunafa",
    tagline: "The Authentic Middle Eastern Masterpiece",
    primaryColor: "text-[#C89B3C]", // Brand Gold
    secondaryColor: "bg-[#111111]", // Brand Charcoal
    bgVideo: "/videos/kunafa-hero.mp4", // You'll need to drop a placeholder video in public/videos
    features: ["Luxury Ingredients", "Export Quality", "Authentic Recipe"],
  },
  "kurkos": {
    id: "kurkos",
    name: "Kurkos Snacks",
    tagline: "Unstoppable Crunch, Unforgettable Flavor",
    primaryColor: "text-[#D62828]", // Kurkos Red
    secondaryColor: "bg-[#F7B538]", // Kurkos Yellow
    bgVideo: "/videos/kurkos-hero.mp4",
    features: ["Perfect Crunch", "Bold Flavors", "Party Ready"],
  },
  "puro": {
    id: "puro",
    name: "Puro Drinks",
    tagline: "Nature's Refreshment",
    primaryColor: "text-[#2A9D8F]", // Puro Green
    secondaryColor: "bg-[#F4A261]", // Puro Orange
    bgVideo: "/videos/puro-hero.mp4",
    features: ["100% Natural", "Vitamin Enriched", "No Added Sugar"],
  }
};

// Helper function to fetch brand data securely
export const getBrandTheme = (brandId: string): BrandTheme | null => {
  return brandThemes[brandId] || null;
};