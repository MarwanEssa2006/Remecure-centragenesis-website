export type ProductSlug =
  | "centra-genesis-kids"
  | "ferro-genesis-kids"
  | "grow-genesis-kids";

export interface ActiveIngredient {
  name: string;
  amount: string | null;
  note: string;
}

export type BenefitIconKey =
  | "cell"
  | "shield"
  | "sparkles"
  | "droplets"
  | "heart"
  | "zap"
  | "brain"
  | "ruler";

export interface ProductBenefit {
  title: string;
  description: string;
  iconKey: BenefitIconKey;
}

export interface CustomerHighlight {
  title: string;
  text: string;
  iconKey: BenefitIconKey;
}

export interface KeyIngredient {
  name: string;
  /** Only shown when stated in the verified product sheet. */
  amount?: string;
  text: string;
}

/**
 * Plain-language content for the product page. Every statement is a
 * rewording of verified facts elsewhere in this record — no new claims.
 */
export interface CustomerContent {
  /** One-line summary shown under the product name. */
  promise: string;
  /** Two short sentences for the hero. */
  summary: string;
  madeFor: string;
  highlights: readonly CustomerHighlight[];
  keyIngredients: readonly KeyIngredient[];
}

export interface Product {
  slug: ProductSlug;
  name: string;
  category: string;
  subtitle: string;
  primaryFocus: string;
  heroActiveSummary: string;
  supportingActivesSummary: string;
  overview: string;
  description: string;
  packSize: string;
  flavour: string;
  packagingFormat: string;
  imagePath: string;
  /** Transparent-background packshot derived from imagePath (omitted when the artwork is not approved for display). */
  cutoutPath?: string;
  imageAlt: string;
  accentHex: string;
  accentTextHex: string;
  accentTintHex: string;
  highlights: readonly string[];
  benefits: readonly ProductBenefit[];
  actives: readonly ActiveIngredient[];
  fullIngredients: readonly string[];
  tags: readonly string[];
  manufacturingOrigin?: string;
  customer: CustomerContent;
  /** Internal status note — not shown to customers. */
  artworkNote?: string;
  /** Internal status note — not shown to customers. */
  terminologyNote?: string;
}

export const PRODUCTS: readonly [Product, Product, Product] = [
  {
    slug: "centra-genesis-kids",
    name: "Centra Genesis Kids",
    category: "Food Supplement",
    subtitle: "Coenzyme Q10 & Vitamin E Antioxidant Support",
    primaryFocus: "Antioxidant & Cellular Support",
    heroActiveSummary: "100 mg Water-Soluble CoQ10 · 10 mg Vitamin E",
    supportingActivesSummary: "Natural Vitamin E (10 mg)",
    overview:
      "Centra Genesis Kids combines water-soluble Coenzyme Q10 with natural Vitamin E in a cola-flavoured syrup.",
    description:
      "A cola-flavoured syrup with water-soluble Coenzyme Q10 and natural Vitamin E to help protect cells from oxidative stress.",
    packSize: "100 mL oral syrup (Cola Flavour)",
    flavour: "Natural Cola Flavour",
    packagingFormat: "100 mL amber glass bottle with black ribbed cap in outer carton",
    imagePath: "/images/products/centra-genesis-kids.jpg",
    cutoutPath: "/images/products/centra-genesis-kids-cutout.png",
    customer: {
      promise: "Antioxidant support in a cola-flavoured syrup",
      summary:
        "A cola-flavoured syrup for children that combines Coenzyme Q10 with natural Vitamin E. Vitamin E helps protect cells from oxidative stress.",
      madeFor: "Children",
      highlights: [
        {
          title: "Helps protect cells",
          text: "Vitamin E helps protect cells from oxidative stress.",
          iconKey: "shield",
        },
        {
          title: "Coenzyme Q10",
          text: "Coenzyme Q10 is found naturally in the body's cells.",
          iconKey: "cell",
        },
        {
          title: "Easy to take",
          text: "A cola-flavoured syrup kids enjoy.",
          iconKey: "droplets",
        },
      ],
      keyIngredients: [
        {
          name: "Coenzyme Q10",
          amount: "100 mg",
          text: "The main ingredient, in a water-soluble form.",
        },
        {
          name: "Vitamin E",
          amount: "10 mg",
          text: "Natural Vitamin E that helps protect cells from oxidative stress.",
        },
      ],
    },
    imageAlt:
      "Centra Genesis Kids 100 mL carton and amber glass oral syrup bottle",
    accentHex: "#00D2E8",
    accentTextHex: "#007B8A",
    accentTintHex: "#E6FAFC",
    highlights: [
      "Contains 100 mg Coenzyme Q10 with natural Vitamin E.",
      "Vitamin E helps protect cells from oxidative stress.",
      "Water-soluble Coenzyme Q10 in a cola-flavoured syrup kids enjoy.",
    ],
    benefits: [
      {
        title: "Cellular Support",
        description: "Coenzyme Q10 is found naturally in the body's cells.",
        iconKey: "cell",
      },
      {
        title: "Antioxidant Support",
        description: "Vitamin E helps protect cells from oxidative stress.",
        iconKey: "shield",
      },
      {
        title: "Water-Soluble CoQ10",
        description:
          "100 mg water-soluble Coenzyme Q10, the main active in every dose.",
        iconKey: "sparkles",
      },
      {
        title: "Easy to Take",
        description: "A cola-flavoured syrup kids enjoy.",
        iconKey: "droplets",
      },
    ],
    actives: [
      {
        name: "Coenzyme Q10 (water-soluble)",
        amount: "100 mg",
        note: "Water-soluble form and the main active in every dose.",
      },
      {
        name: "Natural Vitamin E",
        amount: "10 mg",
        note: "Helps protect cells from oxidative stress.",
      },
    ],
    fullIngredients: [
      "Coenzyme Q10 (water-soluble)",
      "Natural Vitamin E",
      "Vegetable Glycerine",
      "Xanthan Gum",
      "Citric Acid",
      "Natural Cola Flavour",
      "Potassium Sorbate",
      "Sodium Benzoate",
      "Steviol Glycosides",
      "Water",
    ],
    tags: [
      "Centra Genesis Kids",
      "Kids CoQ10 Syrup",
      "Coenzyme Q10",
      "Antioxidant Support",
      "Cola Flavour",
    ],
    artworkNote:
      "Product copy and specifications on this page reflect the verified Centra Genesis Kids product sheet. Packaging artwork is pending final visual confirmation.",
  },
  {
    slug: "ferro-genesis-kids",
    name: "Ferro Genesis Kids",
    category: "Food Supplement",
    subtitle: "Iron Support for Blood Health, Energy & Immunity",
    primaryFocus: "Blood Health, Energy & Immunity",
    heroActiveSummary: "10.77 mg Lipofer® Iron · Vitamin C, B12 & Folate",
    supportingActivesSummary:
      "Vitamin C (25 mg), Vitamin B12 (1.25 µg), Folate / Quatrefolic® (200 µg)",
    overview:
      "Ferro Genesis Kids is a cola-flavoured syrup combining microencapsulated iron (Lipofer®) with Vitamin C, B12, and Folate to support blood health, energy, and immunity.",
    description:
      "A cola-flavoured syrup with Lipofer® iron, Vitamin C, B12, and Folate to support blood health, energy, and immunity in children.",
    packSize: "100 mL oral syrup (Cola Flavour)",
    flavour: "Natural Cola Flavour",
    packagingFormat: "100 mL amber glass bottle with black ribbed cap in outer carton",
    imagePath: "/images/products/ferro-genesis-kids.jpg",
    cutoutPath: "/images/products/ferro-genesis-kids-cutout.png",
    customer: {
      promise: "Iron support for blood health, energy & immunity",
      summary:
        "A cola-flavoured iron syrup for children, with Vitamin C, Vitamin B12 and Folate. Its iron is designed for a milder metallic taste.",
      madeFor: "Children",
      highlights: [
        {
          title: "Healthy blood",
          text: "Iron, B12 and Folate support normal red blood cell formation.",
          iconKey: "heart",
        },
        {
          title: "Less tiredness",
          text: "Helps reduce tiredness and fatigue.",
          iconKey: "zap",
        },
        {
          title: "Immune system",
          text: "Supports the normal function of the immune system.",
          iconKey: "shield",
        },
        {
          title: "Milder taste",
          text: "Microencapsulated iron designed for a milder metallic taste.",
          iconKey: "droplets",
        },
      ],
      keyIngredients: [
        {
          name: "Iron",
          amount: "10.77 mg",
          text: "A microencapsulated iron designed for a milder metallic taste.",
        },
        {
          name: "Vitamin C",
          amount: "25 mg",
          text: "Supports normal iron absorption.",
        },
        {
          name: "Vitamin B12 & Folate",
          amount: "1.25 µg · 200 µg",
          text: "Support normal blood formation.",
        },
      ],
    },
    imageAlt:
      "Ferro Genesis Kids 100 mL carton and amber glass oral syrup bottle",
    accentHex: "#F5007A",
    accentTextHex: "#B8005C",
    accentTintHex: "#FFF0F7",
    highlights: [
      "Supports normal red blood cell formation.",
      "Contains 10.77 mg Iron (Lipofer®), Vitamin C, B12, and Folate.",
      "Helps reduce tiredness and fatigue.",
      "Supports the normal function of the immune system.",
    ],
    benefits: [
      {
        title: "Blood Health",
        description:
          "Iron, B12, and Folate support normal red blood cell formation.",
        iconKey: "heart",
      },
      {
        title: "Energy Support",
        description: "Helps reduce tiredness and fatigue.",
        iconKey: "zap",
      },
      {
        title: "Immunity Support",
        description: "Supports the normal function of the immune system.",
        iconKey: "shield",
      },
      {
        title: "Milder Taste & Absorption",
        description:
          "Lipofer® microencapsulated iron designed for a milder metallic taste, paired with Vitamin C (25 mg) to support normal iron absorption.",
        iconKey: "droplets",
      },
    ],
    actives: [
      {
        name: "Iron (Lipofer®)",
        amount: "10.77 mg",
        note: "Microencapsulated iron designed for a milder metallic taste.",
      },
      {
        name: "Vitamin C",
        amount: "25 mg",
        note: "Supports normal iron absorption.",
      },
      {
        name: "Vitamin B12",
        amount: "1.25 µg",
        note: "Supports normal blood formation.",
      },
      {
        name: "Folate (Quatrefolic®)",
        amount: "200 µg",
        note: "Supports normal blood formation.",
      },
    ],
    fullIngredients: [
      "Iron (Lipofer®)",
      "Vitamin C",
      "Vitamin B12",
      "Folate (Quatrefolic®)",
      "Vegetable Glycerine",
      "Xylitol",
      "Citric Acid",
      "Natural Cola Flavour",
      "Potassium Sorbate",
      "Sodium Benzoate",
      "Water",
    ],
    tags: [
      "Ferro Genesis Kids",
      "Kids Iron Syrup",
      "Iron Supplement for Kids",
      "Lipofer",
      "Vitamin C",
      "Vitamin B12",
      "Folate",
      "Blood Health",
      "Immunity Support",
      "Cola Flavour",
      "Kids Supplements",
      "RemeCure",
    ],
    manufacturingOrigin: "Manufactured in Spain for RemeCure",
    terminologyNote:
      "Formulation details use microencapsulated iron (Lipofer®) per the verified product content sheet; packaging label wording is pending final alignment.",
  },
  {
    slug: "grow-genesis-kids",
    name: "Grow Genesis Kids",
    category: "Food Supplement",
    subtitle: "Support for Healthy Growth & Development",
    primaryFocus: "Growth, Brain & Immunity Support",
    heroActiveSummary: "500 mg L-Lysine · Zinc, Vitamin D & Omega-3",
    supportingActivesSummary:
      "Inulin, Zinc Bisglycinate, Vitamin C, Omega-3 Powder, L-Arginine, Vitamins D3, B1, B6 & B12",
    overview:
      "Grow Genesis Kids combines L-Lysine with Zinc, Vitamin D, Omega-3, and B vitamins in a cola-flavoured syrup.",
    description:
      "A cola-flavoured syrup with L-Lysine, Zinc, Vitamin D, and Omega-3 to support healthy growth, development, and immunity in children.",
    packSize: "100 mL oral syrup (Cola Flavour)",
    flavour: "Natural Cola Flavour",
    packagingFormat: "100 mL amber glass bottle with black ribbed cap in outer carton",
    imagePath: "/images/products/grow-genesis-kids.jpg",
    cutoutPath: "/images/products/grow-genesis-kids-cutout.png",
    customer: {
      promise: "Support for healthy growth & development",
      summary:
        "A cola-flavoured syrup for children that combines L-Lysine with Zinc, Vitamin D, Omega-3 and B vitamins.",
      madeFor: "Children",
      highlights: [
        {
          title: "Growing bones",
          text: "Vitamin D supports normal bone growth in children.",
          iconKey: "ruler",
        },
        {
          title: "Thinking & learning",
          text: "Zinc supports normal cognitive function.",
          iconKey: "brain",
        },
        {
          title: "Immune system",
          text: "Zinc and Vitamin D support normal immune function.",
          iconKey: "shield",
        },
        {
          title: "Easy to take",
          text: "A cola-flavoured syrup kids enjoy.",
          iconKey: "droplets",
        },
      ],
      keyIngredients: [
        {
          name: "L-Lysine",
          amount: "500 mg",
          text: "An essential amino acid and the main ingredient.",
        },
        {
          name: "Zinc",
          text: "Supports normal cognitive and immune function.",
        },
        {
          name: "Vitamin D3",
          text: "Supports normal bone growth and immune function.",
        },
        {
          name: "Omega-3",
          text: "Part of the everyday nutritional support blend.",
        },
      ],
    },
    imageAlt:
      "Grow Genesis Kids 100 mL carton and amber glass oral syrup bottle",
    accentHex: "#FDB913",
    accentTextHex: "#946800",
    accentTintHex: "#FFFBEB",
    highlights: [
      "Supports healthy growth and development.",
      "Contains 500 mg L-Lysine with Zinc, Vitamin D, and Omega-3.",
      "Supports the normal function of the immune system.",
    ],
    benefits: [
      {
        title: "Growth Support",
        description: "Vitamin D supports normal bone growth in children.",
        iconKey: "ruler",
      },
      {
        title: "Brain Support",
        description: "Zinc supports normal cognitive function.",
        iconKey: "brain",
      },
      {
        title: "Immunity Support",
        description: "Zinc and Vitamin D support normal immune function.",
        iconKey: "shield",
      },
      {
        title: "Everyday Nutritional Support",
        description:
          "500 mg L-Lysine rounded out with Vitamin C, B Vitamins (B1, B6, B12), and Omega-3.",
        iconKey: "sparkles",
      },
    ],
    actives: [
      {
        name: "L-Lysine",
        amount: "500 mg",
        note: "An essential amino acid and the main active in every dose.",
      },
      {
        name: "Zinc Bisglycinate",
        amount: null,
        note: "Supports normal cognitive function and normal immune function.",
      },
      {
        name: "Vitamin D3",
        amount: null,
        note: "Supports normal bone growth in children and normal immune function.",
      },
      {
        name: "Omega-3 Powder",
        amount: null,
        note: "Part of the everyday nutritional support blend.",
      },
      {
        name: "Vitamin C & Vitamins B1, B6, B12",
        amount: null,
        note: "Round out the formula with everyday nutritional support.",
      },
      {
        name: "Inulin & L-Arginine",
        amount: null,
        note: "Included in the documented ingredient composition.",
      },
    ],
    fullIngredients: [
      "L-Lysine",
      "Inulin",
      "Zinc Bisglycinate",
      "Vitamin C",
      "Omega-3 Powder",
      "L-Arginine",
      "Vitamins D3, B1, B6 and B12",
      "Citric Acid",
      "Natural Cola Flavour",
      "Potassium Sorbate",
      "Sodium Benzoate",
      "Steviol Glycosides",
      "Water",
    ],
    tags: [
      "Grow Genesis Kids",
      "Kids Growth Syrup",
      "L-Lysine",
      "Immunity Support",
      "Healthy Growth",
      "Cola Flavour",
      "Kids Supplements",
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getRelatedProducts(slug: ProductSlug): readonly Product[] {
  return PRODUCTS.filter((product) => product.slug !== slug);
}
