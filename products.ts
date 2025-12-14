export interface Product {
  id: number
  name: string
  price: number
  category: "human" | "synthetic" | "bundles" | "accessories"
  description: string
  image: string
  inStock: boolean
  features?: string[]
}

export const products: Product[] = [
  // Human Hair Wigs
  {
    id: 1,
    name: "Luxury Brazilian Lace Front Wig",
    price: 180,
    category: "human",
    description:
      "Premium 100% human hair lace front wig with natural hairline. 18-inch length, can be styled and colored.",
    image: "/elegant-black-woman-long-straight-hair-wig.jpg",
    inStock: true,
    features: ["100% Human Hair", "HD Lace Front", "18 inches", "Pre-plucked"],
  },
  {
    id: 2,
    name: "Curly Bob Human Hair Wig",
    price: 150,
    category: "human",
    description: "Gorgeous curly bob style wig made from premium human hair. Perfect for a chic, modern look.",
    image: "/black-woman-curly-bob-wig-natural.jpg",
    inStock: true,
    features: ["Human Hair", "Curly Texture", "12 inches", "Natural Black"],
  },
  {
    id: 3,
    name: "Sleek Straight Closure Wig",
    price: 200,
    category: "human",
    description: "Ultra-smooth straight wig with 4x4 closure. Long-lasting and versatile.",
    image: "/elegant-long-straight-black-hair-wig.jpg",
    inStock: true,
    features: ["4x4 Closure", "20 inches", "Silky Straight", "Virgin Hair"],
  },

  // Synthetic Wigs
  {
    id: 4,
    name: "Glamour Wave Synthetic Wig",
    price: 75,
    category: "synthetic",
    description: "Beautiful wavy synthetic wig with heat-resistant fibers. Easy to maintain and style.",
    image: "/wavy-black-synthetic-wig-glamorous.jpg",
    inStock: true,
    features: ["Heat Resistant", "Wavy Style", "16 inches", "Low Maintenance"],
  },
  {
    id: 5,
    name: "Short Pixie Cut Synthetic",
    price: 50,
    category: "synthetic",
    description: "Trendy pixie cut synthetic wig. Perfect for a bold, confident look.",
    image: "/short-pixie-cut-black-wig.jpg",
    inStock: true,
    features: ["Synthetic Fiber", "Pixie Cut", "6 inches", "Ready to Wear"],
  },
  {
    id: 6,
    name: "Curly Afro Synthetic Wig",
    price: 65,
    category: "synthetic",
    description: "Natural-looking curly afro synthetic wig. Embrace your natural beauty.",
    image: "/curly-afro-natural-hair-wig.jpg",
    inStock: true,
    features: ["Afro Texture", "14 inches", "Volume", "Natural Look"],
  },

  // Bundles & Extensions
  {
    id: 7,
    name: "Brazilian Hair Bundle (3pcs)",
    price: 120,
    category: "bundles",
    description: "Three bundles of premium Brazilian hair. 18, 20, 22 inches. Perfect for full sew-in.",
    image: "/hair-bundles-extensions-natural.jpg",
    inStock: true,
    features: ["3 Bundles", "Mixed Lengths", "Virgin Hair", "Natural Black"],
  },
  {
    id: 8,
    name: "Peruvian Straight Bundle",
    price: 90,
    category: "bundles",
    description: "Single bundle of silky straight Peruvian hair. 20 inches.",
    image: "/straight-hair-extension-bundle.jpg",
    inStock: true,
    features: ["1 Bundle", "20 inches", "Straight", "High Quality"],
  },

  // Accessories
  {
    id: 9,
    name: "Wig Cap Set (5pcs)",
    price: 10,
    category: "accessories",
    description: "Pack of 5 breathable wig caps in neutral tones.",
    image: "/wig-cap-accessories.jpg",
    inStock: true,
    features: ["5 Caps", "Breathable", "Stretchable", "Neutral Colors"],
  },
  {
    id: 10,
    name: "Edge Control Gel",
    price: 8,
    category: "accessories",
    description: "Strong hold edge control gel for perfect baby hairs and sleek styles.",
    image: "/hair-gel-edge-control-product.jpg",
    inStock: true,
    features: ["Strong Hold", "4oz", "Non-flaky", "Shine"],
  },
  {
    id: 11,
    name: "Wig Styling Kit",
    price: 25,
    category: "accessories",
    description: "Complete wig styling kit with combs, pins, and adhesive.",
    image: "/hair-styling-tools-kit.jpg",
    inStock: true,
    features: ["Combs", "T-pins", "Adhesive", "Scissors"],
  },
]

export function getProductsByCategory(category: Product["category"]) {
  return products.filter((p) => p.category === category)
}

export function getProductById(id: number) {
  return products.find((p) => p.id === id)
}
