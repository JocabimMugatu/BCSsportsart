# BCS Art - FSU Playsheet-Inspired Logo

The official logo for BCS Art featuring a chalkboard-style design that blends Florida State University imagery with football playsheet aesthetics.

## Project Overview

The BCS Art logo combines:
- **FSU Colors**: Garnet (#782F40) and Gold (#CEB888)
- **Football Playsheet Elements**: X's and O's, route arrows, formations
- **Chalkboard Aesthetic**: Coaching room vibe with dark background
- **Professional Quality**: Optimized for ecommerce and web use

## Quick Start

1. **View the site**: Open `index.html` in your browser
2. **Use the logo**: Reference `public/logo.svg` or `public/logo.png`

## Logo Design

### Chalkboard Style
The BCS Art logo features a nostalgic coaching room aesthetic with:
- Dark green chalkboard background (#2d3e2e)
- Chalk-style drawings in lighter FSU colors
- Play diagrams above and below the text
- O's with route arrows on top and X's with routes on bottom
- Courier-style font for authentic chalkboard feel
- Subtle spear accent as FSU-inspired motif

This design works exceptionally well on both light and dark backgrounds, making it versatile for various site sections.

## File Structure

```
/
├── index.html                    # Homepage with logo in header, hero, and footer
├── public/
│   ├── logo.svg                  # Primary logo (SVG format)
│   ├── logo.png                  # Primary logo (PNG format)
│   ├── favicon.ico               # Browser favicon
│   ├── site.webmanifest          # Web app manifest
│   └── favicons/
│       ├── favicon-16x16.png
│       ├── favicon-32x32.png
│       ├── apple-touch-icon.png
│       ├── android-chrome-192x192.png
│       └── android-chrome-512x512.png
└── README.md                     # This file
```

## Usage Examples

### HTML
```html
<img src="public/logo.svg" alt="BCS Art Logo" width="400">
```

### CSS
```css
.logo {
  background-image: url('public/logo.svg');
  background-size: contain;
  background-repeat: no-repeat;
}
```

### React/Vue/Angular
```jsx
import logo from './public/logo.svg';

<img src={logo} alt="BCS Art Logo" />
```

## Technical Specifications

- **SVG File**: ~4KB, infinitely scalable, vector format
- **PNG File**: 400px height, ~26KB, optimized for web
- **Color Palette**: 
  - Chalkboard Background: #2d3e2e
  - Chalk Garnet: #a04858
  - Chalk Gold: #E5D4A5
  - FSU Garnet: #782F40
  - FSU Gold: #CEB888
- **Backgrounds**: Works on both light and dark backgrounds
- **Format**: Web-ready and print-ready

## Responsive Design

The logo is implemented with responsive sizing:
- **Header/Navigation**: 60px height (45px on mobile)
- **Footer**: 200px max-width (150px on mobile)
- **Hero/Brand Section**: Scales based on container
- **Favicons**: Multiple sizes for all devices and contexts

## Design Philosophy

The logo incorporates:

1. **Playsheet Authenticity**: Real football diagram elements (X's, O's, routes)
2. **FSU Connection**: Official FSU colors and Seminole-inspired motifs (spear accents)
3. **Coaching Room Feel**: Chalkboard aesthetic creates nostalgic, authentic vibe
4. **Professional Quality**: Clean, scalable design suitable for ecommerce
5. **Versatility**: Works across different contexts, backgrounds, and sizes

## Customization

The logo is provided in SVG format, making it easy to customize:
- Colors can be changed by editing hex values in the SVG
- Elements can be adjusted or removed
- Sizes can be scaled without quality loss
- Can be easily integrated into design systems

## Browser Support

- SVG: All modern browsers (Chrome, Firefox, Safari, Edge)
- PNG: Universal support including older browsers
- Favicons: Comprehensive support across all platforms and devices

## License & Usage

This logo is created for BCS Art's exclusive use. Not officially affiliated with or endorsed by Florida State University.

---

**Logo Implementation**: The chalkboard-style logo (Option 3) is implemented sitewide in the header navigation (with homepage link), footer, hero/brand section, and as favicons across all sizes and formats.
