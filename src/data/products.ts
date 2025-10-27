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
    id: "bcs-championship-canvas",
    sku: "BCS-CHAMP-001",
    name: "2013 National Championship Canvas",
    price: 249.0,
    description:
      "Premium hand-stretched canvas featuring Bryan Stork hoisting the 2013 crystal football. Deep garnet tones with metallic gold highlights.",
    image: "/images/placeholders/product-placeholder.svg",
    dimensions: "24" x 36"",
    limitedEdition: true,
    featured: true,
  },
  {
    id: "bcs-signed-mini-helmet",
    sku: "BCS-MINI-002",
    name: "Signed Garnet Mini Helmet Display",
    price: 189.0,
    description:
      "Authentic Riddell mini helmet with Bryan Stork's signature, mounted on a custom hardwood base with engraved brass nameplate.",
    image: "/images/placeholders/product-placeholder.svg",
    dimensions: "7" x 5" x 5"",
    limitedEdition: true,
  },
  {
    id: "bcs-game-worn-gloves",
    sku: "BCS-GLOVE-003",
    name: "Game-Worn Gloves Shadowbox",
    price: 329.0,
    description:
      "Shadowbox presentation of Bryan's garnet-and-gold Adidas gloves from the 2013 championship season. Includes COA and action photo.",
    image: "/images/placeholders/product-placeholder.svg",
    dimensions: "18" x 22"",
    limitedEdition: true,
  },
  {
    id: "bcs-championship-lithograph",
    sku: "BCS-LITHO-004",
    name: "Championship Celebration Lithograph",
    price: 129.0,
    description:
      "High-definition lithograph capturing the confetti celebration at the Rose Bowl. Printed on archival stock with metallic accents.",
    image: "/images/placeholders/product-placeholder.svg",
    dimensions: "18" x 24"",
  },
  {
    id: "bcs-locker-room-print",
    sku: "BCS-PRINT-005",
    name: "Locker Room Victory Print",
    price: 99.0,
    description:
      "Candid locker room moment minutes after securing the title, celebrating the brotherhood that powered the dynasty.",
    image: "/images/placeholders/product-placeholder.svg",
    dimensions: "16" x 20"",
  },
  {
    id: "bcs-golden-snaps",
    sku: "BCS-PHOTO-006",
    name: "Golden Snap Sequence",
    price: 149.0,
    description:
      "Triptych photo series of the game-winning drive's decisive snaps, rendered in sepia with gold foil stamping.",
    image: "/images/placeholders/product-placeholder.svg",
    dimensions: "12" x 36"",
  },
  {
    id: "bcs-game-plan-board",
    sku: "BCS-BOARD-007",
    name: "Offensive Line Game Plan Board",
    price: 279.0,
    description:
      "Replica sideline board highlighting the key protections from the championship game, annotated by Bryan Stork.",
    image: "/images/placeholders/product-placeholder.svg",
    dimensions: "24" x 30"",
  },
  {
    id: "bcs-ring-render",
    sku: "BCS-RENDER-008",
    name: "Championship Ring Render Print",
    price: 89.0,
    description:
      "Detailed render of the official Florida State championship ring, spotlighting every stone and engraved detail.",
    image: "/images/placeholders/product-placeholder.svg",
    dimensions: "14" x 14"",
    featured: true,
  },
  {
    id: "bcs-bryan-portrait",
    sku: "BCS-PORTRAIT-009",
    name: "Bryan Stork Portrait Series",
    price: 159.0,
    description:
      "Limited portrait print blending illustration and photography to celebrate Bryan's leadership on the offensive line.",
    image: "/images/placeholders/product-placeholder.svg",
    dimensions: "18" x 24"",
    limitedEdition: true,
  },
  {
    id: "bcs-game-used-turf",
    sku: "BCS-TURF-010",
    name: "Rose Bowl Turf Keepsake",
    price: 119.0,
    description:
      "Encapsulated piece of Rose Bowl turf from the championship game paired with a commemorative nameplate and photo.",
    image: "/images/placeholders/product-placeholder.svg",
    dimensions: "6" x 8"",
  },
  {
    id: "bcs-championship-ticket",
    sku: "BCS-TICKET-011",
    name: "Game Ticket Acrylic Block",
    price: 139.0,
    description:
      "Floating acrylic display featuring a replica Rose Bowl ticket with engraved stats and opponent info.",
    image: "/images/placeholders/product-placeholder.svg",
    dimensions: "5" x 7"",
  },
  {
    id: "bcs-akk-tribute",
    sku: "BCS-TRIBUTE-012",
    name: "Offensive Line Wall Tribute",
    price: 209.0,
    description:
      "Metallic print honoring the 2013 offensive line unit with laser-etched signatures and garnet gradient backdrop.",
    image: "/images/placeholders/product-placeholder.svg",
    dimensions: "20" x 32"",
  },
  {
    id: "bcs-game-day-playbook",
    sku: "BCS-PLAYBOOK-013",
    name: "Game Day Playbook Spread",
    price: 189.0,
    description:
      "High-resolution reproduction of Bryan's annotated playbook pages from the championship week prep.",
    image: "/images/placeholders/product-placeholder.svg",
    dimensions: "17" x 22"",
  },
  {
    id: "bcs-fsu-mosaic",
    sku: "BCS-MOSAIC-014",
    name: "Seminole Legacy Mosaic",
    price: 169.0,
    description:
      "Garnet and gold mosaic collage featuring key plays, player portraits, and fan energy from the title run.",
    image: "/images/placeholders/product-placeholder.svg",
    dimensions: "20" x 30"",
  },
  {
    id: "bcs-goal-line-print",
    sku: "BCS-GOAL-015",
    name: "Goal Line Stand Panorama",
    price: 199.0,
    description:
      "Panoramic photograph capturing the decisive goal line stand, finished with archival matte and metallic nameplate.",
    image: "/images/placeholders/product-placeholder.svg",
    dimensions: "12" x 48"",
    featured: true,
  },
];

export const getProductById = (id: string) =>
  products.find((product) => product.id === id);
