export interface NavLinkItem {
  label: string;
  href: string;
  sectionId: "collection" | "philosophy" | "contact";
}

export interface ValuePillar {
  id: string;
  title: string;
  description: string;
  iconKey: "flask" | "sparkles" | "droplets" | "layers";
}

export interface BrandConfig {
  name: string;
  tagline: string;
  taglineLines: readonly [string, string];
  /** Original full-canvas logo (used for favicon). */
  logoPath: string;
  /** Tightly cropped colour logo on transparent background. */
  logoTrimPath: string;
  /** Tightly cropped white silhouette for the black header. */
  logoWhitePath: string;
  logoWidth: number;
  logoHeight: number;
  disclaimer: string;
  copyrightName: string;
  navLinks: readonly NavLinkItem[];
  contact: {
    email: string | null;
    phone: string | null;
    address: string | null;
    inquiryFormEndpoint: string | null;
  };
}

export const BRAND: BrandConfig = {
  name: "CENTRAGENESIS",
  tagline: "Healthy Kids, Brighter Tomorrows",
  taglineLines: ["Healthy kids,", "brighter tomorrows."],
  logoPath: "/images/brand/centragenesis-logo.png",
  logoTrimPath: "/images/brand/centragenesis-logo-trim.png",
  logoWhitePath: "/images/brand/centragenesis-logo-white.png",
  logoWidth: 584,
  logoHeight: 537,
  disclaimer:
    "This product is a dietary supplement and is not intended to diagnose, treat, or cure any disease.",
  copyrightName: "CENTRAGENESIS",
  navLinks: [
    { label: "Collection", href: "/#collection", sectionId: "collection" },
    { label: "Philosophy", href: "/#philosophy", sectionId: "philosophy" },
    { label: "Contact Us", href: "/#contact", sectionId: "contact" },
  ],
  contact: {
    email: null,
    phone: null,
    address: null,
    inquiryFormEndpoint: null,
  },
};

export const VALUE_PILLARS: readonly ValuePillar[] = [
  {
    id: "actives",
    title: "Specialized Actives",
    description:
      "Water-soluble CoQ10, Lipofer® microencapsulated iron, Quatrefolic®, and Zinc Bisglycinate.",
    iconKey: "flask",
  },
  {
    id: "cola-flavour",
    title: "Cola Flavour",
    description:
      "Natural cola-flavoured oral syrups formulated for easy daily intake by kids.",
    iconKey: "sparkles",
  },
  {
    id: "liquid-format",
    title: "100 mL Liquid Syrup",
    description:
      "Consistent 100 mL oral syrup format presented in protective amber glass bottles.",
    iconKey: "droplets",
  },
  {
    id: "targeted-formulas",
    title: "Three Formulas",
    description:
      "Three distinct formulations supporting antioxidant defense, blood & energy, and growth.",
    iconKey: "layers",
  },
];
