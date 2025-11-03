# BCS Sports Art Ecommerce Site

A modern ecommerce site for handcrafted FSU memorabilia and inspirational art. Built with React, TypeScript, Vite, Tailwind CSS, and Stripe.

## Getting Started

```bash
npm install
npm run dev
```

The development server will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
npm run preview
```

## Updating Products

Non-technical updates are handled from a single file:

- `src/data/products.ts` contains all 16 product entries.
- Each product includes `id`, `sku`, `name`, `price`, `description`, `image`, and optional `images` fields.
- The `images` field is an array that supports multiple product views (front/back/both).
- Place new images in `public/images/...` (for example, `public/images/products/ring.jpg`) and update the `image` path accordingly (`"/images/products/ring.jpg"`).
- Set `featured: true` to highlight a product on the home page.
- `limitedEdition: true` adds the limited badge.

> Tip: IDs are used for page URLs. Stick to lowercase words separated by dashes (e.g. `bcs-championship-canvas`).

## Stripe Integration

The checkout flow is ready for Stripe Elements. To activate live or test payments, add the following environment variables in a `.env` file at the project root:

```
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_123... # Your Stripe publishable key
VITE_STRIPE_PAYMENT_INTENT_URL=https://your-domain.com/api/create-payment-intent
```

The `VITE_STRIPE_PAYMENT_INTENT_URL` should point to a backend endpoint that creates payment intents and returns `{ clientSecret: string }`. When these values are missing, the app will fall back to a simulated payment flow for testing.

## Cart Persistence

Cart contents are saved in `localStorage` under the key `bcs-sports-art-cart-v1`, ensuring visitors keep their items between sessions.

## Key Features

- Responsive design optimized for mobile, tablet, and desktop.
- Hero-driven home page with featured products and brand story sections.
- Product catalog with search and quick filters.
- Product detail pages highlighting authenticity notes and related pieces.
- Sliding cart drawer with quantity management and order summary.
- Multi-step checkout with validation, order summary, and Stripe Elements payments.
- Order confirmation screen summarizing shipping, totals, and purchase details.
- Placeholder artwork (`public/images/placeholders/product-placeholder.svg`) that can be replaced with real photography at any time.

## Styling & Theming

Tailwind CSS powers styling across the site. Theme colors, fonts, and global tokens reside in `tailwind.config.js`. The palette follows Florida State garnet and gold branding, and `Inter` (body) / `Oswald` (headings) are loaded via Google Fonts.

## Folder Structure

```
src/
├── components/      // Reusable UI components (layout, cart, products)
├── context/         // Cart context with localStorage persistence
├── data/            // Product fixtures
├── hooks/           // Custom React hooks
├── pages/           // Route-level pages
├── providers/       // App-level providers (Router, Stripe, Cart)
├── services/        // API helpers (Stripe payment intent)
├── types/           // Shared TypeScript interfaces
└── utils/           // Formatting helpers
```

## Accessibility Notes

- All interactive elements include focus states and accessible labels.
- The cart drawer behaves as a dialog with background locking.
- Form validation provides inline messaging for quick error resolution.

## Animations & Feedback

Buttons, cards, and the cart drawer feature subtle transitions to polish the user experience. Checkout includes loading and error states to keep visitors informed throughout the payment process.
