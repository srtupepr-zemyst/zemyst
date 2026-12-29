export type CertificationState = "pending" | "obtained" | "not_applicable";

export type Product = {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  category: string;
  materialSource: string;
  specifications: { key: string; value: string }[];
  applications: string[];
  images: { src: string; alt: string }[];
  certificationStatus: CertificationState;
  certificationNumber?: string;
  variants: { name: string; price: number }[];
  availability: "in-stock" | "out-of-stock" | "pre-order";
  isSample: true;
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  author: string;
  date: string;
  readingTime: number;
  featuredImage?: string;
  featuredImageAlt?: string;
  content: string;
  status: "draft" | "published";
  isSample: true;
};

export const sampleProducts: Product[] = [
  {
    id: "sample-1",
    slug: "sample-rice-stubble-food-tray",
    name: "Sample Product 1 — Rice Stubble Food Tray",
    shortDescription:
      "Placeholder molded fiber food tray formulated from post-harvest rice stubble.",
    description:
      "Sample placeholder entry representing a rigid, single-use food service tray concept made from pressed agricultural waste fibers. Final material ratios, thermal limits, and shelf-life metrics will be populated from verified lab sheets in a later stage.",
    price: 18.0,
    category: "Food Service",
    materialSource: "Agricultural waste: rice stubble",
    specifications: [
      { key: "Primary Feedstock", value: "Rice stubble fiber (placeholder)" },
      { key: "Forming Process", value: "Wet-pressed molded pulp (sample)" },
      { key: "Pack Size", value: "50 units (sample placeholder)" },
      { key: "Finish", value: "Unbleached natural matte" },
      { key: "Testing Status", value: "Pending lab documentation" },
    ],
    applications: [
      "Takeaway meal service",
      "Event catering trays",
      "Dry and warm prepared foods",
      "Pilot packaging evaluations",
    ],
    images: [
      {
        src: "/images/product-1.jpg",
        alt: "Sample molded food packaging tray made from pressed natural rice stubble fiber on an ivory background",
      },
      {
        src: "/images/product-3.jpg",
        alt: "Alternate sample view of matte plant-fiber tableware containers",
      },
    ],
    certificationStatus: "pending",
    variants: [
      { name: "Standard — Pack of 50", price: 18.0 },
      { name: "Bulk — Pack of 200", price: 64.0 },
    ],
    availability: "pre-order",
    isSample: true,
  },
  {
    id: "sample-2",
    slug: "sample-agricultural-fiber-mailer-box",
    name: "Sample Product 2 — Agricultural Fiber Mailer Box",
    shortDescription:
      "Placeholder protective shipping mailer and pulp insert for lightweight parcels.",
    description:
      "Sample placeholder entry for a corrugated and molded plant-fiber mailer designed for e-commerce and sample dispatch. Structural compression values and moisture resistance figures are intentionally omitted until verified test reports are available.",
    price: 24.0,
    category: "Protective Packaging",
    materialSource: "Agricultural waste: wheat and rice straw pulp",
    specifications: [
      { key: "Primary Feedstock", value: "Blended straw pulp (placeholder)" },
      { key: "Construction", value: "Rigid mailer with molded fiber corner inserts" },
      { key: "Pack Size", value: "25 mailers (sample placeholder)" },
      { key: "Color", value: "Natural warm kraft-ivory" },
      { key: "Testing Status", value: "Pending lab documentation" },
    ],
    applications: [
      "Direct-to-consumer parcel shipping",
      "Cosmetics and personal care kits",
      "Fragile ceramic or glass cushioning",
      "B2B sample box dispatch",
    ],
    images: [
      {
        src: "/images/product-2.jpg",
        alt: "Sample sustainable molded plant-fiber mailer boxes and cushioning inserts on a warm ivory surface",
      },
      {
        src: "/images/product-1.jpg",
        alt: "Alternate sample texture detail of pressed agricultural waste fiber",
      },
    ],
    certificationStatus: "pending",
    variants: [
      { name: "Small — Pack of 25", price: 24.0 },
      { name: "Medium — Pack of 25", price: 32.0 },
    ],
    availability: "in-stock",
    isSample: true,
  },
  {
    id: "sample-3",
    slug: "sample-bagasse-takeaway-container",
    name: "Sample Product 3 — Bagasse Takeaway Container",
    shortDescription:
      "Placeholder hinged takeaway container utilizing sugarcane bagasse and straw fiber.",
    description:
      "Sample placeholder entry representing a molded plant-fiber clamshell container for hot and cold meals. Final food-contact compliance statements and composting certification numbers will be displayed only once obtained and verified.",
    price: 22.0,
    category: "Tableware",
    materialSource: "Agricultural residue: sugarcane bagasse & straw",
    specifications: [
      { key: "Primary Feedstock", value: "Sugarcane bagasse fiber (placeholder)" },
      { key: "Closure Style", value: "Two-tab friction latch (sample)" },
      { key: "Pack Size", value: "50 containers (sample placeholder)" },
      { key: "Surface Texture", value: "Matte unbleached off-white" },
      { key: "Testing Status", value: "Pending lab documentation" },
    ],
    applications: [
      "Quick-service dining",
      "Cafeteria and campus meal programs",
      "Cold salad and grain bowls",
      "Hospitality grab-and-go packaging",
    ],
    images: [
      {
        src: "/images/product-3.jpg",
        alt: "Sample compostable molded fiber tableware and takeaway containers on a soft ivory background",
      },
      {
        src: "/images/product-2.jpg",
        alt: "Alternate sample view of natural agricultural pulp packaging",
      },
    ],
    certificationStatus: "pending",
    variants: [
      { name: "600 ml — Pack of 50", price: 22.0 },
      { name: "900 ml — Pack of 50", price: 28.0 },
    ],
    availability: "in-stock",
    isSample: true,
  },
  {
    id: "sample-4",
    slug: "sample-pressed-fiber-utility-sheet",
    name: "Sample Product 4 — Pressed Fiber Utility Sheet",
    shortDescription:
      "Placeholder flat sheet stock derived from agricultural waste for prototyping and laminating.",
    description:
      "Sample placeholder entry representing flat, compressed plant-fiber sheets intended for material exploration, die-cutting trials, and secondary packaging dividers. Technical datasheets will be attached after Stage 2 database integration and lab verification.",
    price: 35.0,
    category: "Raw Material Sheets",
    materialSource: "Agricultural waste: rice stubble & natural binder",
    specifications: [
      { key: "Primary Feedstock", value: "Rice stubble fiber mat (placeholder)" },
      { key: "Format", value: "Flat cut sheets (sample placeholder)" },
      { key: "Pack Size", value: "10 sheets (sample placeholder)" },
      { key: "Finish", value: "Uncoated matte fibrous surface" },
      { key: "Testing Status", value: "Pending lab documentation" },
    ],
    applications: [
      "Carton dividers and layer pads",
      "Die-cut packaging prototypes",
      "Studio material evaluation kits",
      "Educational sample boards",
    ],
    images: [
      {
        src: "/images/product-1.jpg",
        alt: "Sample pressed agricultural fiber material tray illustrating unbleached fiber surface texture",
      },
      {
        src: "/images/product-2.jpg",
        alt: "Alternate sample view showing molded natural fiber forms",
      },
    ],
    certificationStatus: "pending",
    variants: [
      { name: "A4 Sample Pack — 10 Sheets", price: 35.0 },
      { name: "A3 Trial Pack — 10 Sheets", price: 54.0 },
    ],
    availability: "pre-order",
    isSample: true,
  },
];

export const sampleBlogPosts: BlogPost[] = [
  {
    slug: "sample-understanding-biodegradable-materials",
    title: "Sample Article 1 — Understanding Biodegradable Materials",
    excerpt:
      "A clear, plain-language primer on how biodegradation depends on material composition, standards, and end-of-life conditions.",
    category: "Materials Guide",
    tags: ["Sample", "Biodegradability", "Standards"],
    author: "Editorial Team (Placeholder)",
    date: "2026-01-15",
    readingTime: 4,
    featuredImage: "/images/blog-1.jpg",
    featuredImageAlt:
      "Dried rice straw stalks and pressed sustainable plant-fiber sheets arranged on a warm ivory linen surface",
    status: "published",
    isSample: true,
    content: `> **Sample Content Notice:** This article is placeholder copy for Stage 1 layout and typography verification. Verified editorial articles will replace this entry in Stage 5.

## Why precise language matters

Words like *biodegradable*, *compostable*, and *bio-based* describe distinct properties — they are not interchangeable.

- **Bio-based** describes the origin of a material's feedstock (such as plant fiber or agricultural residue).
- **Biodegradable** describes a chemical process in which microorganisms break a material down under specific environmental conditions.
- **Compostable** specifies that biodegradation occurs within a defined timeframe under controlled composting conditions without leaving harmful residue.

## Conditions shape outcomes

A material that breaks down in an industrial composting facility does not automatically behave the same way in a home compost bin, a municipal landfill, or a marine environment. Industrial composting typically requires sustained temperatures of **55–60°C** and **50–65% humidity**, along with managed aeration and microbial activity.

## What to look for on material specs

When evaluating any sustainable material alternative, look for:

1. **Feedstock transparency** — what raw material is actually used, and where is it sourced?
2. **Named standards and scope** — which testing standard applies, and under what environment?
3. **Verification status** — whether certification is pending, obtained (with a traceable certificate number), or not applicable.

Clear boundaries help buyers, engineers, and consumers make informed decisions rather than relying on vague green claims.`,
  },
  {
    slug: "sample-designing-with-agricultural-residues",
    title: "Sample Article 2 — Designing with Agricultural Residues",
    excerpt:
      "An introductory look at how post-harvest fibers like rice stubble and straw can be evaluated for practical packaging applications.",
    category: "Circular Design",
    tags: ["Sample", "Agricultural Waste", "Packaging"],
    author: "Editorial Team (Placeholder)",
    date: "2026-02-01",
    readingTime: 3,
    featuredImage: "/images/blog-2.jpg",
    featuredImageAlt:
      "Organic compost soil, dried natural plant fibers, and a sprig of sage leaf arranged on a light neutral surface",
    status: "published",
    isSample: true,
    content: `> **Sample Content Notice:** This article is placeholder copy for Stage 1 layout and typography verification. Verified editorial articles will replace this entry in Stage 5.

## Starting from feedstock, not hype

Agricultural residues — such as rice stubble, wheat straw, and sugarcane bagasse — are fibrous byproducts left after harvest. Evaluating them as raw materials starts with practical engineering questions:

- How consistent is the fiber length and moisture content across harvests?
- What forming method suits the target part geometry?
- What barrier properties are genuinely required for the application?

## Matching material to application

Rather than treating one formulation as a universal replacement, material-first design pairs the right fiber sheet or molded pulp with the real constraints of each use case:

| Application Area | Primary Consideration | Typical Evaluation Step |
| --- | --- | --- |
| Dry food trays | Rigidity and surface smoothness | Dimensional and handling check |
| Protective inserts | Cushioning and crush behavior | Drop and transit trial |
| Flat utility sheets | Consistency and die-cut accuracy | Prototyping run |

## Honest end-of-life guidance

Even when a product uses renewable agricultural fiber, end-of-life communication should remain grounded. Coatings, binders, and local waste infrastructure all affect how a material should be disposed of. Sharing clear, bounded guidance is part of responsible material development.`,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return sampleProducts.find((product) => product.slug === slug);
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return sampleBlogPosts.find((post) => post.slug === slug);
}

export function getProductCategories(products: Product[]): string[] {
  return Array.from(new Set(products.map((p) => p.category))).sort();
}
