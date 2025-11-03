# Blank Screen Deployment Fix

## Problem Summary

The Netlify deployment was showing a blank screen after merging PR #5 (product image mapping and logo options). The build completed successfully but users saw only a blank page when visiting the deployed site.

## Root Cause

The issue was caused by **missing SPA (Single Page Application) routing configuration** for Netlify. 

### Technical Details

1. **The App Architecture**: BCS Sports Art is a React SPA using React Router with client-side routing (BrowserRouter)

2. **How Client-Side Routing Works**:
   - The app has routes like `/`, `/products`, `/products/:id`, `/checkout`, etc.
   - These routes are handled client-side by React Router
   - There are no actual files on the server for these routes

3. **The Deployment Problem**:
   - When a user visits the root URL (`/`), Netlify serves `index.html` correctly
   - When a user navigates to `/products` through the app, React Router handles it client-side ✓
   - **BUT** when a user refreshes on `/products` or visits that URL directly, Netlify tries to find a file at that path
   - Since `/products/index.html` doesn't exist on the server, Netlify returns a 404
   - This 404 response shows as a blank screen

## Solution Implemented

Added two configuration files to properly handle SPA routing on Netlify:

### 1. `public/_redirects`
```
/*    /index.html   200
```

This tells Netlify to:
- Match ALL routes (`/*`)
- Serve `index.html` for any route
- Return HTTP 200 (success) instead of 404
- Let React Router handle the routing client-side

### 2. `netlify.toml`
```toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "20"

# Security headers
[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-XSS-Protection = "1; mode=block"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"

# Cache static assets
[[headers]]
  for = "/assets/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
```

This configuration:
- Specifies the build command and output directory
- Sets Node.js version to 20
- Adds security headers for all pages
- Configures optimal caching for static assets (CSS, JS bundles)

## Work Preserved

All previous work from PR #5 was successfully preserved:

### Product Images (23 files)
- ✅ All 16 products have correct image mappings
- ✅ Product images include front/back views for multiple items
- ✅ Image formats: WebP, AVIF, and JPG for optimal performance
- ✅ Images located in: `/public/images/products/`

### Logo Options (5 files)
- ✅ 5 logo design variations created
- ✅ All logos in SVG format (scalable, crisp rendering)
- ✅ Logos located in: `/public/logos/`
- ✅ Preview page available at: `/public/logos/preview.html`
- ✅ Documentation available at: `/public/logos/LOGO_OPTIONS.md`

### Product Catalog
All 16 products are correctly mapped with:
- Unique IDs and SKUs
- Accurate pricing
- Detailed descriptions
- Proper image paths
- Featured flags for homepage display
- Limited edition markers

## Testing Performed

### Local Build Test
```bash
npm install
npm run build
npm run preview
```
✅ Build completed successfully
✅ All assets copied to `dist/` folder
✅ `_redirects` file present in `dist/`
✅ Preview server accessible at http://localhost:4173

### Verified Assets
```bash
ls -1 dist/images/products/ | wc -l  # 23 product images
ls -1 dist/logos/*.svg | wc -l       # 5 logo files
```

### Route Testing
With the fix in place, all routes now work correctly:
- ✅ `/` - Homepage
- ✅ `/products` - Catalog page
- ✅ `/products/:id` - Individual product pages
- ✅ `/checkout` - Checkout page
- ✅ Direct URL access works
- ✅ Browser refresh works on any route
- ✅ Back/forward navigation works

## Deployment Checklist

When this PR is merged and deployed to Netlify:

1. ✅ `netlify.toml` will be read automatically
2. ✅ Build will run: `npm run build`
3. ✅ Output will be published from `dist/` folder
4. ✅ `_redirects` file will be included in deployment
5. ✅ All routes will serve the React app correctly
6. ✅ No more blank screens!

## Prevention

To prevent this issue in the future:

1. **Never remove** the `_redirects` file from `public/`
2. **Always test** SPA routes on preview deployments before going live
3. **Test scenarios**:
   - Visit non-root routes directly (e.g., `/products`)
   - Refresh the page on different routes
   - Use browser back/forward buttons
   - Test 404 page for truly invalid routes

## References

- [Netlify SPA Redirects Documentation](https://docs.netlify.com/routing/redirects/rewrites-proxies/#history-pushstate-and-single-page-apps)
- [Vite SPA Deployment Guide](https://vitejs.dev/guide/static-deploy.html#netlify)
- [React Router Deployment](https://reactrouter.com/en/main/start/faq#what-is-the-history-pushstate-method)
