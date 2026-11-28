/**
 * Central business configuration.
 * Every name, description, service, product and contact detail shown on the site lives here.
 * Items marked "PLACEHOLDER" must be replaced with real business information.
 */
import constructionSite from "@/assets/construction-site.jpg";
import projectResidential from "@/assets/project-residential.jpg";
import projectCivil from "@/assets/project-civil.jpg";
import paintCans from "@/assets/paint-cans.jpg";
import paintInterior from "@/assets/paint-interior.jpg";

export const contact = {
  // PLACEHOLDER: digits only, with country code, no "+" (e.g. 919876543210)
  whatsappNumber: "910000000000",
  phoneDisplay: "+91 00000 00000 (placeholder)",
  phoneHref: "tel:+910000000000",
  email: "hello@example.com (placeholder)",
  emailHref: "mailto:hello@example.com",
  social: {
    facebook: "#",
    instagram: "#",
    youtube: "#",
  },
};

export const whatsappMessages = {
  construction:
    "Hello, I am interested in your construction and engineering services. I would like to discuss a project.",
  paints:
    "Hello, I would like to enquire about paints and related products. Please share the available options.",
  general: "Hello, I would like to know more about your businesses.",
} as const;

export type BusinessKey = "construction" | "paints";

export function whatsappLink(kind: keyof typeof whatsappMessages) {
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(whatsappMessages[kind])}`;
}

export const construction = {
  name: "Honey Comb Construction",
  shortTagline: "Building with strength. Delivering with precision.",
  tagline: "Building Tomorrow with Strength and Precision.",
  description:
    "Explore our construction and engineering capabilities, with a focus on quality workmanship, reliable execution and customer satisfaction.",
  address: "Address line, City, State – PIN (placeholder)",
  heroImage: constructionSite,
  // Suggested categories — edit titles and descriptions once services are confirmed.
  services: [
    { icon: "Building2", title: "Building Construction", description: "Structural construction planned and executed with care at every stage." },
    { icon: "Home", title: "Residential Construction", description: "Homes and residential spaces built for comfort and durability." },
    { icon: "Store", title: "Commercial Construction", description: "Functional commercial spaces designed around how you work." },
    { icon: "Ruler", title: "Civil Engineering", description: "Engineering support for foundations, structures and site works." },
    { icon: "Hammer", title: "Renovation & Maintenance", description: "Upgrades, repairs and upkeep for existing buildings." },
    { icon: "HardHat", title: "Other Engineering Services", description: "Tell us about your requirement and we will discuss how we can help." },
  ],
  // PLACEHOLDER projects — replace with real completed projects.
  projects: [
    { image: projectResidential, title: "Project title (placeholder)", category: "Residential", location: "Location to be added", description: "Short project description will appear here." },
    { image: projectCivil, title: "Project title (placeholder)", category: "Civil Engineering", location: "Location to be added", description: "Short project description will appear here." },
    { image: constructionSite, title: "Project title (placeholder)", category: "Commercial", location: "Location to be added", description: "Short project description will appear here." },
  ],
};

export const paints = {
  name: "Manavai Paints & Chemicals",
  shortTagline: "Quality paints and materials to bring your spaces to life.",
  tagline: "Colour Your World. Quality You Can Trust.",
  description:
    "Discover quality paints, painting materials and related products for your residential and commercial needs.",
  address: "Shop address, City, State – PIN (placeholder)",
  heroImage: paintCans,
  categories: [
    { icon: "Sofa", title: "Interior Paints", swatch: "mp-blue" },
    { icon: "Sun", title: "Exterior Paints", swatch: "mp-yellow" },
    { icon: "Layers", title: "Primers", swatch: "mp-red" },
    { icon: "PaintRoller", title: "Wall Putty", swatch: "mp-blue" },
    { icon: "Droplets", title: "Waterproofing Solutions", swatch: "mp-yellow" },
    { icon: "Brush", title: "Painting Accessories", swatch: "mp-red" },
    { icon: "FlaskConical", title: "Chemicals & Related Products", swatch: "mp-blue" },
  ],
  // PLACEHOLDER products — replace with real products and brands.
  products: [
    { image: paintInterior, name: "Sample interior emulsion", category: "Interior Paints", brand: "Brand to be added", description: "Placeholder product — details will be updated." },
    { image: paintCans, name: "Sample exterior paint", category: "Exterior Paints", brand: "Brand to be added", description: "Placeholder product — details will be updated." },
    { image: paintCans, name: "Sample primer", category: "Primers", brand: "Brand to be added", description: "Placeholder product — details will be updated." },
  ],
};

export const about = {
  heading: "Two Specialities. One Commitment to Quality.",
  description:
    "Bringing together construction and engineering expertise with paint and material solutions, our businesses aim to serve customers through specialised services and quality products.",
  note: "Honey Comb Construction and Manavai Paints & Chemicals are separate businesses that share a common identity and values.",
};

export const values = [
  { icon: "BadgeCheck", title: "Commitment to Quality", text: "Careful workmanship and dependable products." },
  { icon: "Users", title: "Customer-Centric Approach", text: "We listen first and recommend what fits your needs." },
  { icon: "ShieldCheck", title: "Reliable Solutions", text: "Practical answers you can count on." },
  { icon: "Briefcase", title: "Professional Service", text: "Clear communication from enquiry to completion." },
  { icon: "Handshake", title: "Long-Term Relationships", text: "We aim to be the people you return to." },
];
