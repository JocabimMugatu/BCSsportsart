# Post-Deployment Checklist

After this PR is merged and deployed to Netlify, verify the following:

## ✅ Site Accessibility
- [ ] Visit the homepage - should load without blank screen
- [ ] Check browser console - no JavaScript errors
- [ ] Verify page title: "BCS Sports Art | Championship Memorabilia"

## ✅ Routing (Critical Fix)
- [ ] Visit `/products` directly in browser - should load catalog page
- [ ] Refresh the page on `/products` - should NOT show blank screen
- [ ] Visit a product URL like `/products/last-play-max-246` - should load product page
- [ ] Refresh on product page - should still work
- [ ] Visit `/checkout` - should load checkout page
- [ ] Use browser back/forward buttons - should work correctly
- [ ] Visit invalid URL like `/nonexistent` - should show 404 page

## ✅ Product Catalog (16 Products)
- [ ] Catalog page shows 16 products
- [ ] All product images load correctly
- [ ] Product names and prices display correctly
- [ ] Featured products show on homepage (3 products)
- [ ] Limited edition badges appear on appropriate products (3 total)

### Product List to Verify
1. The Last Play "Max 246 Z-Post" - $58 (Featured)
2. 6 Ceramic Coasters - $90
3. The Last Drive - All 9 Plays - $60 (Featured)
4. Cutting Board - $65
5. 1 Coaster - $32
6. 2 Coasters - $42
7. 4 Coasters - $55
8. 6 Coasters - $75
9. The Last Drive Charcuterie Slab - $85 (Featured)
10. The Last Play Wall Art - $93
11. Max 246 Z-Post Poplar Board - $350 (Limited Edition)
12. The Last Drive Engraved - $200 (Limited Edition)
13. Troubles Less, Blessings More - $40
14. Hammer Away - $55
15. Be a Wolf - $55
16. Ward to Dunn 1993 vs UF - $350 (Limited Edition)

## ✅ Images
- [ ] All 23 product images load (check Network tab)
- [ ] Product images have correct aspect ratios
- [ ] No broken image icons
- [ ] Images are optimized (WebP/AVIF formats where applicable)
- [ ] Placeholder SVG loads for favicon

## ✅ Logo Assets
- [ ] 5 logo SVG files exist in `/logos/` directory
- [ ] Logo preview page accessible at `/logos/preview.html` (if needed)
- [ ] Current logo displays correctly in header

## ✅ Cart Functionality
- [ ] Add product to cart - cart icon updates with count
- [ ] Open cart drawer - shows added items
- [ ] Update quantity in cart - calculations update correctly
- [ ] Remove item from cart - works as expected
- [ ] Cart persists after page refresh (localStorage)
- [ ] Empty cart state shows appropriate message

## ✅ Navigation
- [ ] Header links work (Home, Products)
- [ ] Footer links present and formatted correctly
- [ ] Logo in header links to homepage
- [ ] Cart icon opens drawer
- [ ] Mobile menu works on small screens

## ✅ Product Detail Pages
- [ ] Product name, price, description display
- [ ] Main product image loads
- [ ] Multiple images show thumbnail gallery (where applicable)
- [ ] "Add to Cart" button works
- [ ] "View Full Catalog" link works
- [ ] Featured/Limited badges show correctly

## ✅ Checkout Flow
- [ ] Form validation works (email, phone, address)
- [ ] Order summary shows correct totals
- [ ] Shipping calculation displays
- [ ] Stripe Elements loads (or shows test mode message)
- [ ] Can complete test checkout (if Stripe configured)

## ✅ Performance
- [ ] Page loads in under 3 seconds
- [ ] No console errors or warnings
- [ ] Images lazy load on scroll
- [ ] CSS and JS bundles are minified
- [ ] Static assets cache correctly (check Response Headers)

## ✅ Mobile Responsiveness
- [ ] Site looks good on mobile (< 768px)
- [ ] Navigation menu works on mobile
- [ ] Product grid adjusts to single column
- [ ] Cart drawer slides in correctly
- [ ] Forms are usable on mobile
- [ ] Text is readable without zooming

## ✅ SEO & Meta Tags
- [ ] Page title is correct
- [ ] Meta description is present
- [ ] Favicon loads
- [ ] Google Fonts load correctly (Inter and Oswald)

## ✅ Netlify Configuration
- [ ] Build logs show successful deployment
- [ ] Build command: `npm run build` ✓
- [ ] Publish directory: `dist` ✓
- [ ] Node version: 20 ✓
- [ ] `_redirects` file present in deploy ✓
- [ ] Security headers applied (check Response Headers)
- [ ] Asset caching headers applied (check `/assets/*` headers)

## 🚨 Critical Issues to Watch For
If any of these occur, investigate immediately:

- **Blank screen** - Check `_redirects` file is deployed
- **404 errors on routes** - Verify SPA redirect rule is active
- **Images not loading** - Check asset paths and CORS
- **JavaScript errors** - Check browser console and Netlify function logs
- **Stripe errors** - Verify API keys if using live mode

## 📊 Netlify Deploy Preview
Before merging, check the Netlify deploy preview URL:
1. Click "View deploy" in PR
2. Run through this entire checklist on the preview
3. Fix any issues before merging to production

## ✅ Success Criteria
- ✅ No blank screens on any route
- ✅ All 16 products display with correct images
- ✅ 5 logo files accessible in repository
- ✅ Site navigation works correctly
- ✅ Cart functionality operates as expected
- ✅ Checkout flow is accessible
- ✅ Mobile experience is smooth

---

**Last Updated**: After fixing blank screen deployment issue  
**Related Docs**: See `BLANK_SCREEN_FIX.md` and `DEPLOYMENT_FIX_SUMMARY.md`
