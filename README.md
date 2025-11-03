# BCS Art - FSU Playsheet-Inspired Logos

A collection of 5 unique logo designs for BCS Art that blend Florida State University imagery with football playsheet aesthetics.

## Project Overview

This project delivers professional logo designs that combine:
- **FSU Colors**: Garnet (#782F40) and Gold (#CEB888)
- **Football Playsheet Elements**: X's and O's, route arrows, formations, field markings
- **Professional Quality**: Optimized for ecommerce and web use

## Quick Start

1. **View the logos**: Open `public/logos/fsu-options/preview.html` in your browser
2. **See it in context**: Open `index.html` to see the default logo in use
3. **Choose your favorite**: All 5 options are available in both SVG and PNG formats

## Logo Options

### Option 1: Play Formation Integration
Traditional playbook style with X's and O's around the text. Great for authentic sports feel.

### Option 2: Route-Formed Letters  
Most creative option - the "BCS" letters are drawn using play routes. Unique brand differentiation.

### Option 3: Chalkboard Style
Coaching room aesthetic with dark chalkboard background. Perfect for dark-themed designs.

### Option 4: Minimalist Modern ⭐ (Default)
Clean contemporary design that scales perfectly. Best for professional ecommerce sites.

### Option 5: Bold Graphic Statement
Maximum visual impact with bold elements. Great for hero sections and merchandise.

## File Structure

```
/
├── index.html                          # Demo homepage using default logo
├── public/
│   └── logos/
│       └── fsu-options/
│           ├── logo-fsu-option-1.svg   # SVG version of Option 1
│           ├── logo-fsu-option-1.png   # PNG version of Option 1
│           ├── logo-fsu-option-2.svg
│           ├── logo-fsu-option-2.png
│           ├── logo-fsu-option-3.svg
│           ├── logo-fsu-option-3.png
│           ├── logo-fsu-option-4.svg
│           ├── logo-fsu-option-4.png
│           ├── logo-fsu-option-5.svg
│           ├── logo-fsu-option-5.png
│           ├── preview.html            # Interactive preview of all logos
│           └── README.md               # Detailed logo documentation
└── README.md                           # This file
```

## Usage Examples

### HTML
```html
<img src="public/logos/fsu-options/logo-fsu-option-4.svg" alt="BCS Art Logo" width="400">
```

### CSS
```css
.logo {
  background-image: url('public/logos/fsu-options/logo-fsu-option-4.svg');
  background-size: contain;
  background-repeat: no-repeat;
}
```

### React/Vue/Angular
```jsx
import logo from './public/logos/fsu-options/logo-fsu-option-4.svg';

<img src={logo} alt="BCS Art Logo" />
```

## Technical Specifications

- **SVG Files**: 2-4KB each, infinitely scalable, vector format
- **PNG Files**: 400px height, 17-27KB each, optimized for web
- **Color Palette**: 
  - Garnet: #782F40
  - Gold: #CEB888
- **Backgrounds**: Optimized for light backgrounds (except Option 3)
- **Format**: Web-ready and print-ready

## Design Philosophy

Each logo incorporates:

1. **Playsheet Authenticity**: Real football diagram elements (X's, O's, routes, formations)
2. **FSU Connection**: Official FSU colors and subtle Seminole-inspired motifs (spears, arrows)
3. **Professional Quality**: Clean, scalable designs suitable for ecommerce
4. **Playful Touch**: Flirtatious engagement with FSU branding without copying official logos
5. **Versatility**: Works across different contexts and sizes

## Customization

All logos are provided in SVG format, making them easy to customize:
- Colors can be changed by editing hex values in the SVG
- Elements can be adjusted or removed
- Sizes can be scaled without quality loss
- Can be easily integrated into design systems

## Browser Support

- SVG: All modern browsers (Chrome, Firefox, Safari, Edge)
- PNG: Universal support including older browsers

## License & Usage

These logos are created for BCS Art's exclusive use. Not officially affiliated with or endorsed by Florida State University.

## Support

For questions or modifications, refer to `public/logos/fsu-options/README.md` for detailed documentation of each logo option.

---

**Current Default**: Option 4 (Minimalist Modern) is set as the default logo in `index.html`. You can easily swap to any other option by changing the file reference.
