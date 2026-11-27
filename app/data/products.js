export const products = [
  {
    slug: "corrugation-gum-powder",
    name: "Corrugation Gum Powder",
    shortName: "Corrugation gum",
    image: "/assets/corrugation.webp",
    heroImage: "/assets/corrugated-kraft.webp",
    alt: "Illustrative close-up of corrugated kraft board layers",
    summary: "For buyers discussing bonding requirements in corrugated board production.",
    application: "Corrugated box manufacturing",
    applicationText: "Start with this product when your requirement is connected to bonding fluted paper and liners in corrugated board work.",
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
    summary: "For paper and board pasting enquiries where the materials and process need to be discussed.",
    application: "Paper pasting",
    applicationText: "Start with this product when you need to discuss pasting paper or board and want sales to confirm the suitable option.",
    askSales: [
      "The papers or boards you need to bond",
      "Where the adhesive is used in your process",
      "Your approximate monthly requirement and delivery city",
    ],
  },
  {
    slug: "dextgin",
    name: "Dextgin",
    shortName: "Dextgin",
    image: "/assets/dextgin.webp",
    heroImage: "/assets/dextgin.webp",
    alt: "Illustrative mound of fine powder on kraft paper",
    summary: "A product name printed on the supplied SMB Enterprise business card; confirm application and spelling with sales.",
    application: "Paper converting",
    applicationText: "Use your end application and material details to help sales confirm whether Dextgin is the right product to discuss.",
    askSales: [
      "Your intended paper-converting application",
      "The material, machine, or process involved",
      "The exact product name and available option to quote",
    ],
    needsConfirmation: true,
  },
];

export function getProduct(slug) {
  return products.find((product) => product.slug === slug);
}

export function getProductByName(name) {
  return products.find((product) => product.name === name);
}
