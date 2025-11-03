# BCS Sports Art Ecommerce Site

A modern ecommerce experience for Bryan Stork's championship memorabilia collection. Built with React, TypeScript, Vite, Tailwind CSS, and Stripe.

> **✅ Latest Update (Nov 3, 2025)**: Fixed Netlify blank page issue by removing redundant redirect configuration. See [FIX_SUMMARY.md](FIX_SUMMARY.md) for details.

## Table of Contents

- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Netlify Deployment](#netlify-deployment)
- [Updating Products](#updating-products)
- [Stripe Integration](#stripe-integration)
- [Cart Persistence](#cart-persistence)
- [Key Features](#key-features)
- [Styling & Theming](#styling--theming)
- [Folder Structure](#folder-structure)
- [Accessibility Notes](#accessibility-notes)

## Getting Started

### Local Development Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd bcs-sports-art
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Then edit `.env` with your actual values (see [Environment Variables](#environment-variables) section below)

4. **Start the development server**
   ```bash
   npm run dev
   ```
   The development server will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

The build command will:
1. Run TypeScript type checking (`tsc -b`)
2. Build the production bundle with Vite
3. Output files to the `dist` directory

## Environment Variables

The application uses environment variables for configuration. All required variables are prefixed with `VITE_` to be accessible in the client-side code.

### Required Environment Variables

Create a `.env` file in the project root with the following variables:

#### `VITE_STRIPE_PUBLISHABLE_KEY`
- **Description**: Your Stripe publishable key for frontend payments
- **Required**: Optional (app will work without Stripe in test mode)
- **Format**: Starts with `pk_test_` (test) or `pk_live_` (production)
- **Example**: `pk_test_51A1B2C3D4E5F6G7H8I9J0K1L2M3N4O5P6Q7R8S9T0U1V2W3X4Y5Z6`
- **Where to get it**: [Stripe Dashboard → Developers → API Keys](https://dashboard.stripe.com/apikeys)

#### `VITE_STRIPE_PAYMENT_INTENT_URL`
- **Description**: Backend endpoint URL that creates Stripe payment intents
- **Required**: Optional (app will fall back to simulated payment flow)
- **Format**: Full HTTPS URL to your backend API endpoint
- **Example**: `https://your-backend-api.com/api/create-payment-intent`
- **Notes**: 
  - The endpoint should accept POST requests with JSON payload
  - Must return `{ clientSecret: string }` on success
  - If not provided, checkout will use a simulated payment flow for testing

### Setting Environment Variables

#### Local Development
1. Copy `.env.example` to `.env`
2. Fill in your actual values
3. Restart the dev server

#### Netlify Deployment
1. Go to your Netlify site dashboard
2. Navigate to **Site settings → Environment variables**
3. Add each variable:
   - Key: `VITE_STRIPE_PUBLISHABLE_KEY`
   - Value: Your actual Stripe publishable key
   - Options: Select appropriate scopes (all contexts or specific branches)
4. Trigger a redeploy for changes to take effect

**Important**: Never commit `.env` files containing real keys to version control. The `.gitignore` file is configured to exclude these files.

## Netlify Deployment

This project is optimized for deployment on Netlify with automatic CI/CD.

### Prerequisites
- A [Netlify account](https://app.netlify.com/signup)
- Repository hosted on GitHub, GitLab, or Bitbucket

### Deployment Steps

#### Option 1: Deploy via Netlify UI

1. **Connect your repository**
   - Log in to Netlify
   - Click "Add new site" → "Import an existing project"
   - Select your Git provider and authorize Netlify
   - Choose your repository

2. **Configure build settings** (should auto-detect from `netlify.toml`)
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Click "Show advanced" to add environment variables

3. **Add environment variables**
   - Add `VITE_STRIPE_PUBLISHABLE_KEY` with your Stripe publishable key
   - Optionally add `VITE_STRIPE_PAYMENT_INTENT_URL` if using backend

4. **Deploy**
   - Click "Deploy site"
   - Wait for the build to complete
   - Your site will be live at `<random-name>.netlify.app`

#### Option 2: Deploy via Netlify CLI

```bash
# Install Netlify CLI globally
npm install -g netlify-cli

# Login to Netlify
netlify login

# Initialize and deploy
netlify init

# For subsequent deploys
netlify deploy --prod
```

### Post-Deployment Configuration

1. **Custom Domain** (optional)
   - Go to Site settings → Domain management
   - Add your custom domain
   - Configure DNS records as instructed

2. **HTTPS**
   - Automatically provisioned by Netlify
   - Free SSL certificate via Let's Encrypt

3. **Build Hooks** (optional)
   - Create webhooks for automated deploys
   - Site settings → Build & deploy → Build hooks

### Netlify Configuration

The `netlify.toml` file includes:
- **Build settings**: Node 20, npm build command, dist publish directory
- **SPA routing**: Redirects all routes to index.html for client-side routing
- **Security headers**: X-Frame-Options, X-XSS-Protection, etc.
- **Cache optimization**: Long-term caching for static assets

### Troubleshooting Deployment

**Build fails:**
- Check that Node version matches (specified as 20 in netlify.toml)
- Verify all dependencies are in `package.json`
- Review build logs in Netlify dashboard

**Environment variables not working:**
- Ensure variable names start with `VITE_`
- Check that variables are set in Netlify UI
- Trigger a fresh deploy after adding variables

**404 errors on page refresh:**
- Verify `netlify.toml` redirect rules are present
- Check that `public/_redirects` file exists
- Ensure publish directory is set to `dist`

## Updating Products

Non-technical updates are handled from a single file:

### Product Data Location
- **File**: `src/data/products.ts`
- Contains all 15 product entries
- Each product includes: `id`, `sku`, `name`, `price`, `description`, `image`, and optional fields

### Product Fields

```typescript
{
  id: string;              // URL-friendly identifier (e.g., "bcs-championship-canvas")
  sku: string;             // Stock keeping unit (e.g., "BCS-CHAMP-001")
  name: string;            // Display name
  price: number;           // Price in USD (e.g., 249.99)
  description: string;     // Full product description
  image: string;           // Path to image (e.g., "/images/products/ring.jpg")
  dimensions?: string;     // Optional: Physical dimensions (e.g., '24" x 36"')
  limitedEdition?: boolean; // Optional: Adds "Limited Edition" badge
  featured?: boolean;      // Optional: Shows on homepage featured section
}
```

### Adding/Updating Product Images

1. **Place images in the public directory**
   ```
   public/images/products/your-image.jpg
   ```

2. **Update the product's image field**
   ```typescript
   image: "/images/products/your-image.jpg"
   ```

3. **Image recommendations**
   - Format: JPG or PNG
   - Aspect ratio: 1:1 (square) or 4:3 recommended
   - Size: Optimized for web (< 500KB recommended)
   - Resolution: 800x800px minimum for product cards

### Managing Featured Products

Set `featured: true` in the product object to display on the homepage hero section:

```typescript
{
  id: "bcs-championship-canvas",
  // ... other fields
  featured: true,  // This product will appear on homepage
}
```

### Product ID Guidelines

- Use lowercase letters and dashes only
- Keep it descriptive and URL-friendly
- Examples: `bcs-championship-canvas`, `signed-mini-helmet`, `game-worn-gloves`
- IDs are used in URLs: `/products/bcs-championship-canvas`

## Stripe Integration

The checkout flow is ready for Stripe Elements payments.

### Setup Steps

1. **Create a Stripe account**
   - Sign up at [stripe.com](https://stripe.com)
   - Complete account verification

2. **Get API keys**
   - Navigate to [Developers → API Keys](https://dashboard.stripe.com/apikeys)
   - Copy your **Publishable key** (starts with `pk_test_` or `pk_live_`)

3. **Configure environment variables**
   ```env
   VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_key_here
   VITE_STRIPE_PAYMENT_INTENT_URL=https://your-api.com/create-payment-intent
   ```

4. **Backend endpoint** (optional but recommended for production)
   - Create a backend endpoint to create payment intents
   - Accept POST requests with cart and customer data
   - Return `{ clientSecret: string }`
   - See `src/services/stripe.ts` for expected payload format

### Test Mode

When environment variables are not set:
- App runs in **simulated payment mode**
- Checkout flow works without actual payment processing
- Useful for testing UI/UX without Stripe setup
- Shows success page after checkout completion

### Payment Flow

1. Customer adds items to cart
2. Proceeds to checkout
3. Fills in contact and shipping information
4. Payment details form (Stripe Elements)
5. Submit payment
6. Confirmation page with order details

## Cart Persistence

- Cart contents saved in `localStorage`
- Key: `bcs-sports-art-cart-v1`
- Persists between browser sessions
- Automatic quantity updates and item removal
- Total calculation with proper formatting

## Key Features

- ✅ **Responsive Design**: Optimized for mobile, tablet, and desktop
- ✅ **Hero-Driven Homepage**: Featured products and brand story sections
- ✅ **Product Catalog**: Search functionality and quick filters
- ✅ **Product Details**: Individual pages with authenticity notes
- ✅ **Shopping Cart**: Sliding drawer with quantity management
- ✅ **Multi-Step Checkout**: Validation and Stripe Elements integration
- ✅ **Order Confirmation**: Summary of purchase with order details
- ✅ **Client-Side Routing**: Fast navigation with React Router
- ✅ **TypeScript**: Full type safety throughout the application
- ✅ **Placeholder Artwork**: Easy to replace with real photography

## Styling & Theming

### CSS Framework
- **Tailwind CSS** powers all styling
- Utility-first approach for rapid development
- Custom configuration in `tailwind.config.js`

### Color Palette
- **Primary**: Florida State Garnet (`#782F40`)
- **Accent**: Florida State Gold (`#CEB888`)
- **Background**: Warm white (`#fffdfa`)
- **Text**: Deep brown (`#2d1a1e`)

### Typography
- **Headings**: Oswald (bold, uppercase for impact)
- **Body**: Inter (clean, readable)
- **Loaded via**: Google Fonts (see `index.html`)

### Customization
Edit `tailwind.config.js` to:
- Modify color scheme
- Adjust font families
- Change spacing scale
- Update breakpoints

## Folder Structure

```
src/
├── components/          # Reusable UI components
│   ├── cart/           # Cart drawer and item row
│   ├── layout/         # Header, footer, and layout wrapper
│   └── product/        # Product card and grid
├── context/            # React context providers
│   └── CartContext.tsx # Cart state with localStorage persistence
├── data/               # Static data and fixtures
│   └── products.ts     # Product catalog (edit this!)
├── hooks/              # Custom React hooks
│   └── useLocalStorage.ts
├── pages/              # Route-level page components
│   ├── HomePage.tsx
│   ├── CatalogPage.tsx
│   ├── ProductDetailPage.tsx
│   ├── CheckoutPage.tsx
│   ├── OrderConfirmationPage.tsx
│   └── NotFoundPage.tsx
├── providers/          # App-level providers
│   ├── AppProviders.tsx
│   └── StripeElementsProvider.tsx
├── services/           # External API integrations
│   └── stripe.ts       # Stripe payment intent creation
├── types/              # TypeScript type definitions
│   ├── cart.ts
│   ├── checkout.ts
│   └── product.ts
└── utils/              # Utility functions
    └── format.ts       # Currency and text formatting
```

## Accessibility Notes

- ✅ All interactive elements include focus states
- ✅ Semantic HTML throughout
- ✅ ARIA labels for screen readers
- ✅ Cart drawer functions as accessible dialog
- ✅ Form validation with inline error messages
- ✅ Keyboard navigation support
- ✅ Color contrast meets WCAG AA standards

## Animations & Feedback

- Smooth transitions on buttons and cards
- Cart drawer slide-in animation
- Loading states during checkout
- Error handling with user-friendly messages
- Success confirmations

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Optimizations

- ✅ Code splitting with React lazy loading (future enhancement)
- ✅ Vite's optimized production builds
- ✅ Asset optimization and tree shaking
- ✅ Long-term caching for static assets (via Netlify config)
- ✅ Minimal bundle size with selective imports

## Development Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Run ESLint
npm run lint
```

## Support & Maintenance

For issues, questions, or feature requests:
1. Check existing documentation
2. Review error messages in browser console
3. Check Netlify build logs for deployment issues
4. Review Stripe dashboard for payment issues

## License

Private project - All rights reserved.

---

Built with ❤️ for BCS Sports Art
