export const products = [
  {
    slug: "corrugation-gum-powder",
    name: "Corrugation Gum Powder",
    shortName: "Corrugation gum",
    image: "/assets/corrugation.webp",
    heroImage: "/assets/corrugated-kraft.webp",
    alt: "Illustrative close-up of corrugated kraft board layers",
    summary: "Specially designed for corrugated board with high adhesion.",
    application: "Corrugated box manufacturing",
    applicationText: "Start with this product when you manufacture corrugated boxes or work with corrugated board.",
    brochureClaim: "High adhesion for corrugated board",
    packSizes: ["25 kg", "30 kg", "50 kg"],
    askSales: [
      "The paper and board combination you use",
      "Your production process and approximate quantity",
      "Any grade, preparation, or application requirement",
    ],
  },
  {
    slug: "pasting-gum-powder",
    name: "Pasting Gum Powder",
    shortName: "Pasting gum",
    image: "/assets/pasting.webp",
    heroImage: "/assets/pasting.webp",
    alt: "Illustrative paperboard surface with a swatch of adhesive paste",
    summary: "Excellent bonding strength for all types of pasting applications.",
    application: "Paper pasting",
    applicationText: "Start with this product for paper, board, and other pasting applications.",
    brochureClaim: "Excellent bonding strength",
    packSizes: ["25 kg", "30 kg", "50 kg"],
    askSales: [
      "The papers or boards you need to bond",
      "Where the adhesive is used in your process",
      "Your approximate monthly requirement and delivery city",
    ],
  },
  {
    slug: "dextrin-gum-powder",
    name: "Dextrin Gum Powder",
    shortName: "Dextrin gum",
    image: "/assets/dextgin.webp",
    heroImage: "/assets/dextgin.webp",
    alt: "Illustrative mound of fine gum powder",
    summary: "High performance dextrin for strong and durable bonding.",
    application: "Paper and board industry",
    applicationText: "Start with this product for paper and board applications that need strong and durable bonding.",
    brochureClaim: "Strong and durable bonding",
    packSizes: ["25 kg", "30 kg", "50 kg"],
    askSales: [
      "Your intended paper-converting application",
      "The material, machine, or process involved",
      "The exact product name and available option to quote",
    ],
  },
  {
    slug: "auto-plant-gum-powder",
    name: "Auto Plant Gum Powder",
    shortName: "Auto plant gum",
    image: "/assets/corrugated-kraft.webp",
    heroImage: "/assets/corrugated-kraft.webp",
    alt: "Illustrative packaging board in a production setting",
    summary: "Suitable for auto plant applications with consistent quality.",
    application: "Auto plant application",
    applicationText: "Start with this product when your process is connected to an auto plant application and you need consistent quality.",
    brochureClaim: "Consistent quality for auto plant applications",
    packSizes: ["25 kg", "30 kg", "50 kg"],
    askSales: [
      "The auto plant application you support",
      "Your process, material, and approximate quantity",
      "Your delivery city and required packing",
    ],
  },
];

export function getProduct(slug) {
  if (slug === "dextgin") return products.find((product) => product.slug === "dextrin-gum-powder");
  return products.find((product) => product.slug === slug);
}

export function getProductByName(name) {
  return products.find((product) => product.name === name);
}
