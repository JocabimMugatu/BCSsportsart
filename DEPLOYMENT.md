# Deployment Checklist for BCS Sports Art

This document provides a step-by-step checklist for deploying the BCS Sports Art ecommerce site to Netlify.

## Pre-Deployment Checklist

### 1. Code Quality
- [x] All TypeScript errors resolved
- [x] ESLint passing with no errors
- [x] Build completes successfully (`npm run build`)
- [x] All imports are correct
- [x] No console errors in development mode

### 2. Configuration Files
- [x] `netlify.toml` created with proper build settings
- [x] `public/_redirects` created for SPA routing
- [x] `.env.example` created with all required environment variables
- [x] `.gitignore` updated to exclude `.env` files

### 3. Environment Variables Documented
- [x] `VITE_STRIPE_PUBLISHABLE_KEY` - Stripe publishable key
- [x] `VITE_STRIPE_PAYMENT_INTENT_URL` - Backend API endpoint (optional)

### 4. Documentation
- [x] README.md updated with deployment instructions
- [x] Environment variables fully documented
- [x] Product update instructions included
- [x] Local development setup documented

## Netlify Deployment Steps

### Initial Setup

1. **Create Netlify Account**
   - Go to [netlify.com](https://netlify.com)
   - Sign up with GitHub/GitLab/Bitbucket

2. **Connect Repository**
   - Click "Add new site" → "Import an existing project"
   - Select your Git provider
   - Authorize Netlify to access your repositories
   - Choose the BCS Sports Art repository

3. **Configure Build Settings**
   The following settings should be auto-detected from `netlify.toml`:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Node version**: 20

4. **Set Environment Variables**
   - Click "Show advanced" during initial setup, or
   - Go to Site settings → Environment variables after deployment
   
   Add the following variables:
   
   | Variable Name | Value | Notes |
   |--------------|-------|-------|
   | `VITE_STRIPE_PUBLISHABLE_KEY` | `pk_test_...` or `pk_live_...` | Get from Stripe Dashboard |
   | `VITE_STRIPE_PAYMENT_INTENT_URL` | `https://your-api.com/...` | Optional: Backend endpoint |

5. **Deploy Site**
   - Click "Deploy site"
   - Wait for build to complete (usually 2-3 minutes)
   - Check deploy logs for any errors

### Post-Deployment Verification

1. **Test Homepage**
   - [ ] Homepage loads correctly
   - [ ] Featured products display
   - [ ] Hero section renders properly
   - [ ] Navigation works

2. **Test Product Pages**
   - [ ] Product catalog loads all 15 products
   - [ ] Individual product pages work
   - [ ] Product images display (even if placeholders)
   - [ ] "Add to Cart" buttons function

3. **Test Cart Functionality**
   - [ ] Cart drawer opens and closes
   - [ ] Items can be added to cart
   - [ ] Quantity can be updated
   - [ ] Items can be removed
   - [ ] Cart persists on page refresh
   - [ ] Totals calculate correctly (subtotal, tax, shipping, total)

4. **Test Checkout Flow**
   - [ ] Checkout page loads
   - [ ] Contact information form validates
   - [ ] Shipping information form validates
   - [ ] Payment section loads (Stripe Elements if configured)
   - [ ] Form submission works
   - [ ] Order confirmation page displays

5. **Test Routing**
   - [ ] All navigation links work
   - [ ] Direct URL access works for all pages
   - [ ] 404 page displays for invalid routes
   - [ ] Browser back/forward buttons work

6. **Test Responsive Design**
   - [ ] Mobile view (< 640px) renders correctly
   - [ ] Tablet view (640px - 1024px) renders correctly
   - [ ] Desktop view (> 1024px) renders correctly
   - [ ] Cart drawer is responsive
   - [ ] Checkout forms are mobile-friendly

7. **Test Performance**
   - [ ] Page load time is acceptable (< 3 seconds)
   - [ ] Images load properly
   - [ ] No console errors in browser
   - [ ] Lighthouse score is acceptable (> 80)

## Stripe Integration Testing

### Test Mode (Recommended for Initial Deployment)

If you set `VITE_STRIPE_PUBLISHABLE_KEY` to a test key (`pk_test_...`):

1. **Test Card Numbers** (from Stripe documentation):
   - Success: `4242 4242 4242 4242`
   - Declined: `4000 0000 0000 0002`
   - Requires authentication: `4000 0025 0000 3155`

2. **Test Details**:
   - Expiry: Any future date (e.g., `12/34`)
   - CVC: Any 3 digits (e.g., `123`)
   - ZIP: Any 5 digits (e.g., `12345`)

3. **Verify**:
   - [ ] Payment form loads
   - [ ] Test card is accepted
   - [ ] Payment succeeds
   - [ ] Order confirmation displays
   - [ ] Check Stripe Dashboard for test payment

### Simulated Mode (No Stripe Configuration)

If environment variables are NOT set:
- [ ] Checkout still works in simulated mode
- [ ] Success page displays after form submission
- [ ] No payment actually processed (expected behavior)

## Custom Domain Setup (Optional)

1. **Add Custom Domain**
   - Go to Site settings → Domain management
   - Click "Add custom domain"
   - Enter your domain (e.g., `bcssportsart.com`)

2. **Configure DNS**
   - Add DNS records as instructed by Netlify
   - Typical setup:
     - A record: `75.2.60.5` (Netlify's load balancer)
     - CNAME record: `www` → `your-site.netlify.app`

3. **Enable HTTPS**
   - Netlify automatically provisions SSL certificate
   - Wait for certificate to be issued (usually < 5 minutes)
   - Enable "Force HTTPS" in domain settings

4. **Verify**
   - [ ] Domain resolves to Netlify site
   - [ ] HTTPS works
   - [ ] www subdomain redirects properly

## Troubleshooting

### Build Fails

**Problem**: Build fails with "Module not found" error
- **Solution**: Ensure all dependencies are in `package.json`
- **Solution**: Check that import paths are correct and case-sensitive

**Problem**: Build fails with TypeScript errors
- **Solution**: Run `npm run build` locally to reproduce
- **Solution**: Fix TypeScript errors in source code
- **Solution**: Ensure `tsconfig.json` is properly configured

**Problem**: Build fails with "Out of memory" error
- **Solution**: Usually not an issue for this project size
- **Solution**: Contact Netlify support to increase build resources

### Environment Variables Not Working

**Problem**: Stripe not loading even though variables are set
- **Solution**: Ensure variable names start with `VITE_` prefix
- **Solution**: Verify variables are set in Netlify UI (not in code)
- **Solution**: Trigger a fresh deploy (clear cache and redeploy)
- **Solution**: Check browser console for errors

**Problem**: Different behavior in production vs. development
- **Solution**: Set variables in `.env` file for local testing
- **Solution**: Ensure production variables match format (URLs, keys, etc.)

### Routing Issues

**Problem**: Blank page on Netlify deployment
- **Solution**: Ensure you're using ONLY `public/_redirects` for SPA routing (not netlify.toml redirects)
- **Solution**: Verify `_redirects` file contains: `/*    /index.html   200`
- **Solution**: Clear Netlify cache and redeploy
- **Solution**: Check browser console for JavaScript errors

**Problem**: 404 errors when refreshing pages
- **Solution**: Check that `public/_redirects` exists with proper SPA rule
- **Solution**: Ensure publish directory is `dist` in netlify.toml
- **Solution**: Verify _redirects file is copied to dist/ folder
- **Solution**: Clear browser cache and try again

**Problem**: Assets (images, CSS, JS) not loading
- **Solution**: Check asset paths in code (should start with `/`)
- **Solution**: Verify assets are in `public/` directory
- **Solution**: Check browser network tab for 404s

### Performance Issues

**Problem**: Slow page load times
- **Solution**: Optimize images (compress, resize, use WebP)
- **Solution**: Enable Netlify's asset optimization features
- **Solution**: Review bundle size with `npm run build` analysis
- **Solution**: Implement lazy loading for images

**Problem**: Large bundle size
- **Solution**: Check for unnecessary dependencies
- **Solution**: Use dynamic imports for heavy components
- **Solution**: Review Vite build output for large chunks

## Continuous Deployment

Once set up, every push to your main branch will:
1. Automatically trigger a build on Netlify
2. Run `npm run build` command
3. Deploy to production if build succeeds
4. Rollback is available if needed

### Branch Deploys (Optional)

- Enable branch deploys in Site settings → Build & deploy
- Each branch gets its own preview URL
- Useful for testing before merging to main

### Deploy Previews (Optional)

- Enable for pull requests
- Automatic preview URLs for each PR
- Test changes before merging

## Monitoring and Maintenance

### Regular Checks

- [ ] Monitor Netlify build logs for failures
- [ ] Check Stripe dashboard for payment issues
- [ ] Review Netlify analytics for traffic patterns
- [ ] Test checkout flow periodically
- [ ] Update dependencies regularly (`npm outdated`)

### Security Updates

- [ ] Keep Node.js version updated in `netlify.toml`
- [ ] Update npm packages monthly: `npm update`
- [ ] Monitor GitHub security advisories
- [ ] Rotate Stripe API keys if compromised

### Backup Strategy

- [ ] Repository is backed up on Git hosting (GitHub/GitLab)
- [ ] Netlify keeps deploy history (rollback available)
- [ ] Document any manual configurations
- [ ] Keep environment variables documented separately

## Support Resources

- **Netlify Documentation**: [docs.netlify.com](https://docs.netlify.com)
- **Netlify Support**: [support.netlify.com](https://support.netlify.com)
- **Stripe Documentation**: [stripe.com/docs](https://stripe.com/docs)
- **Vite Documentation**: [vitejs.dev](https://vitejs.dev)
- **React Router**: [reactrouter.com](https://reactrouter.com)

## Success Criteria

Deployment is considered successful when:
- [x] Site is accessible at Netlify URL
- [ ] All pages load without errors
- [ ] Cart functionality works end-to-end
- [ ] Checkout flow completes successfully
- [ ] Environment variables are properly configured
- [ ] No console errors in production
- [ ] Mobile and desktop views work correctly
- [ ] Performance is acceptable (< 3s load time)

---

**Last Updated**: November 2024
**Maintained By**: BCS Sports Art Development Team
