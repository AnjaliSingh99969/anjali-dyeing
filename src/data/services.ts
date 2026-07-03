import { Service } from "@/lib/types";

export const services: Service[] = [
  {
    id: "fabric-dyeing",
    slug: "fabric-dyeing",
    name: "Fabric & Cloth Dyeing",
    category: "fabrics",
    shortDescription:
      "Premium dyeing for cotton, polyester, viscose, linen, and blended fabrics with exact shade matching.",
    description:
      "Our Okhla and Noida facilities handle bulk fabric dyeing with precision color labs, reactive and disperse dye systems, and strict quality checks. Ideal for fashion brands, exporters, and garment manufacturers.",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    priceFrom: 45,
    unit: "per kg",
    moq: "50 kg",
    turnaround: "5–7 business days",
    features: [
      "Pantone & lab-dip matching",
      "Reactive, disperse & pigment dyeing",
      "Color-fastness testing",
      "Bulk & sample runs",
    ],
    popular: true,
  },
  {
    id: "button-dyeing",
    slug: "button-dyeing",
    name: "Button Dyeing",
    category: "buttons",
    shortDescription:
      "Match buttons to garment shades — plastic, resin, metal, and natural buttons in any color.",
    description:
      "We dye buttons to match your fabric swatches perfectly. Whether you need 500 pieces or 50,000, our button dyeing line delivers consistent, wash-fast colors for apparel and home textiles.",
    image:
      "https://images.unsplash.com/photo-1586075010923-2dd457fb0c71?w=800&q=80",
    priceFrom: 2,
    unit: "per piece",
    moq: "500 pieces",
    turnaround: "3–5 business days",
    features: [
      "Shade matching to fabric swatch",
      "Plastic, resin & metal buttons",
      "Wash-fast finishes",
      "Bulk packaging available",
    ],
    popular: true,
  },
  {
    id: "thread-dyeing",
    slug: "thread-dyeing",
    name: "Thread & Yarn Dyeing",
    category: "threads",
    shortDescription:
      "Custom-dyed sewing threads and yarns for embroidery, stitching, and weaving applications.",
    description:
      "Get threads dyed to your exact specification — polyester, cotton, nylon, and specialty yarns. Perfect for matching stitching thread to garment colors or creating contrast embroidery palettes.",
    image:
      "https://images.unsplash.com/photo-1605727216801-e27ce3625433?w=800&q=80",
    priceFrom: 120,
    unit: "per kg",
    moq: "5 kg",
    turnaround: "3–4 business days",
    features: [
      "Cone & hank dyeing",
      "Polyester, cotton & nylon",
      "Color consistency across batches",
      "Small batch friendly",
    ],
  },
  {
    id: "dress-dyeing",
    slug: "dress-dyeing",
    name: "Dress & Garment Dyeing",
    category: "garments",
    shortDescription:
      "Full garment dyeing for dresses, kurtis, shirts, and ready-made apparel in custom colors.",
    description:
      "Send finished or semi-finished garments for piece dyeing, over-dyeing, or garment wash effects. We work with fashion labels, boutiques, and export houses across Delhi NCR.",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80",
    priceFrom: 85,
    unit: "per piece",
    moq: "100 pieces",
    turnaround: "7–10 business days",
    features: [
      "Piece & over-dyeing",
      "Garment wash effects",
      "Size-wise batch tracking",
      "Quality inspection before dispatch",
    ],
    popular: true,
  },
  {
    id: "sample-development",
    slug: "sample-development",
    name: "Sample & Lab-Dip Development",
    category: "samples",
    shortDescription:
      "Fast lab-dips and strike-offs for approval before bulk production runs.",
    description:
      "Need samples before committing to bulk? Our lab team produces lab-dips, strike-offs, and small swatches within 48 hours so you can approve shades with confidence.",
    image:
      "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&q=80",
    priceFrom: 350,
    unit: "per color",
    moq: "1 color",
    turnaround: "2–3 business days",
    features: [
      "48-hour express option",
      "Up to 3 revision rounds",
      "Digital shade approval",
      "Courier dispatch across India",
    ],
    popular: true,
  },
  {
    id: "custom-color-matching",
    slug: "custom-color-matching",
    name: "Custom Color Matching",
    category: "samples",
    shortDescription:
      "Pantone, CSI, and physical swatch matching for brands with strict color standards.",
    description:
      "Our spectrophotometer-equipped color lab matches any reference — Pantone chips, competitor swatches, or digital color codes — with documented Delta E values for brand compliance.",
    image:
      "https://images.unsplash.com/photo-1541701490577-592f4157b141?w=800&q=80",
    priceFrom: 500,
    unit: "per shade",
    moq: "1 shade",
    turnaround: "3–5 business days",
    features: [
      "Spectrophotometer matching",
      "Pantone & CSI references",
      "Delta E documentation",
      "Brand shade library storage",
    ],
  },
];

export const categoryLabels: Record<string, string> = {
  fabrics: "Fabrics & Cloths",
  buttons: "Buttons",
  threads: "Threads & Yarns",
  garments: "Dresses & Garments",
  samples: "Samples & Lab-Dips",
};

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getServicesByCategory(category: string): Service[] {
  return services.filter((s) => s.category === category);
}
