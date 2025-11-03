/**
 * Product catalog for BCS Sports Art.
 *
 * 👉 Updating products:
 *    1. Edit the objects in the `products` array below. Each object represents one product.
 *    2. Keep the `id` and `sku` unique for every product (recommended format: lowercase words separated by dashes).
 *    3. Update the `image` field with a path to an image placed in `public/images/...`.
 *       - Example: place a file at `public/images/products/ring.jpg` and set `image: "/images/products/ring.jpg"`.
 *    4. Adjust pricing or descriptions as needed. Prices are regular USD amounts (e.g. 199.99).
 *    5. To feature an item on the homepage, set `featured: true`.
 */

import type { Product } from "../types/product";

export const products: Product[] = [
  {
    id: "last-play-max-246",
    sku: "BCS-001",
    name: 'The Last Play "Max 246 Z-Post"',
    price: 58.0,
    description:
      'Premium laser-engraved artwork featuring the play diagram from FSU\'s championship-winning play "Max 246 Z-Post". A perfect piece for any Seminole fan commemorating the unforgettable moment.',
    image: "/images/products/item-1-front.webp",
    images: ["/images/products/item-1-front.webp", "/images/products/item-1-back.webp"],
    featured: true,
  },
  {
    id: "ceramic-coasters-6-pack",
    sku: "BCS-002",
    name: '6 Ceramic Coasters - The Last Play "Max 246 Z-Post"',
    price: 90.0,
    description:
      "Set of 6 premium ceramic coasters featuring the legendary play diagram. Protect your surfaces while celebrating FSU's championship legacy. Perfect for game day entertaining.",
    image: "/images/products/item-2.webp",
  },
  {
    id: "last-drive-all-9-plays",
    sku: "BCS-003",
    name: "The Last Drive - All 9 Plays",
    price: 60.0,
    description:
      "Comprehensive visualization of all 9 plays from FSU's championship-winning drive. A stunning piece of sports history that captures the strategy and execution of a legendary moment.",
    image: "/images/products/item-3.webp",
    featured: true,
  },
  {
    id: "cutting-board-max-246",
    sku: "BCS-004",
    name: 'Cutting Board - The Last Play "Max 246 Z-Post"',
    price: 65.0,
    description:
      "Handcrafted cutting board featuring the iconic play diagram. Functional art that brings FSU pride to your kitchen. Made from quality hardwood with precise laser engraving.",
    image: "/images/products/item-4.webp",
  },
  {
    id: "single-coaster-max-246",
    sku: "BCS-005",
    name: '1 Coaster - The Last Play "Max 246 Z-Post"',
    price: 32.0,
    description:
      "Single premium ceramic coaster featuring the championship play diagram. A thoughtful gift for the Seminole fan who appreciates both form and function.",
    image: "/images/products/item-5-front.webp",
    images: ["/images/products/item-5-front.webp", "/images/products/item-5-back.webp"],
  },
  {
    id: "ceramic-coasters-2-pack",
    sku: "BCS-006",
    name: '2 Coasters - The Last Play "Max 246 Z-Post"',
    price: 42.0,
    description:
      "Set of 2 premium ceramic coasters featuring the legendary play diagram. Perfect starter set for any FSU fan's collection.",
    image: "/images/products/item-6-front.webp",
    images: ["/images/products/item-6-front.webp", "/images/products/item-6-back.webp"],
  },
  {
    id: "ceramic-coasters-4-pack",
    sku: "BCS-007",
    name: '4 Coasters - The Last Play "Max 246 Z-Post"',
    price: 55.0,
    description:
      "Set of 4 premium ceramic coasters featuring the championship play diagram. Ideal for entertaining fellow Seminole fans on game day.",
    image: "/images/products/item-7-front.webp",
    images: ["/images/products/item-7-front.webp", "/images/products/item-7-back.webp"],
  },
  {
    id: "ceramic-coasters-6-pack-deluxe",
    sku: "BCS-008",
    name: '6 Coasters - The Last Play "Max 246 Z-Post"',
    price: 75.0,
    description:
      "Deluxe set of 6 premium ceramic coasters featuring the iconic play diagram. Complete your collection with this comprehensive set celebrating FSU's championship moment.",
    image: "/images/products/item-8-front.webp",
    images: ["/images/products/item-8-front.webp", "/images/products/item-8-back.webp"],
  },
  {
    id: "last-drive-charcuterie-slab",
    sku: "BCS-009",
    name: "The Last Drive Charcuterie Slab",
    price: 85.0,
    description:
      "Large handcrafted charcuterie serving slab featuring the complete championship drive. Perfect for game day gatherings and entertaining in Seminole style.",
    image: "/images/products/item-9.webp",
    featured: true,
  },
  {
    id: "last-play-wall-art",
    sku: "BCS-010",
    name: 'The Last Play "Max 246 Z-Post" Wall Art',
    price: 93.0,
    description:
      "Premium wall-mounted artwork featuring the championship-winning play. Museum-quality piece that brings the excitement of FSU's greatest moment into your home or office.",
    image: "/images/products/item-10-front.webp",
    images: [
      "/images/products/item-10-front.webp",
      "/images/products/item-10-back.webp",
      "/images/products/item-10-both.webp",
    ],
  },
  {
    id: "max-246-poplar-board",
    sku: "BCS-011",
    name: "Max 246 Z-Post Poplar Board",
    price: 350.0,
    description:
      "Exquisite handcrafted poplar board featuring the legendary play diagram. A premium collector's piece with exceptional craftsmanship and attention to detail.",
    image: "/images/products/item-11.webp",
    limitedEdition: true,
  },
  {
    id: "last-drive-all-9-engraved",
    sku: "BCS-012",
    name: "The Last Drive - All 9 Plays Engraved",
    price: 200.0,
    description:
      "Masterfully engraved display featuring all 9 plays from the championship drive. Premium craftsmanship meets FSU pride in this stunning commemorative piece.",
    image: "/images/products/item-12.webp",
    limitedEdition: true,
  },
  {
    id: "troubles-less-blessings-more",
    sku: "BCS-013",
    name: "Troubles Less, Blessings More",
    price: 40.0,
    description:
      "Inspirational wall art with the uplifting message 'May your troubles be less and your blessings be more'. Handcrafted with care and perfect for any home.",
    image: "/images/products/item-13.webp",
  },
  {
    id: "hammer-away",
    sku: "BCS-014",
    name: "Hammer Away",
    price: 55.0,
    description:
      "Motivational artwork featuring the powerful 'Hammer Away' message. Perfect for the office, gym, or any space where you need that extra push to persevere.",
    image: "/images/products/item-14.jpg",
  },
  {
    id: "be-a-wolf",
    sku: "BCS-015",
    name: "Be a Wolf",
    price: 55.0,
    description:
      "Bold statement piece encouraging strength and leadership. Laser-engraved with striking detail, this artwork embodies the spirit of determination and courage.",
    image: "/images/products/item-15.avif",
  },
  {
    id: "ward-to-dunn-1993",
    sku: "BCS-016",
    name: "Ward to Dunn 1993 vs UF",
    price: 350.0,
    description:
      "Historic play diagram commemorating the legendary Ward to Dunn connection in the epic 1993 Florida State vs Florida game. A must-have for serious FSU collectors.",
    image: "/images/products/item-16.avif",
    limitedEdition: true,
  },
];

export const getProductById = (id: string) =>
  products.find((product) => product.id === id);
