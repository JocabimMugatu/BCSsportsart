# BCS Sports Art - Logo Options

This folder contains 5 alternative logo designs for BCS Sports Art. Each option maintains the brand's core identity while exploring different design approaches.

## Color Palette
- **Garnet**: #782F40 (Primary brand color - FSU garnet)
- **Gold**: #CFA67A (Accent color - FSU gold)
- **Background**: #faf8f3 (Cream/off-white for site background)

## Logo Options

### Option 1: Bold Stacked with Championship Trophy
**File**: `logo-option-1.svg`

**Design Elements**:
- Trophy icon symbolizing championship heritage
- Bold, modern BCS typography with wide letter-spacing
- Clean serif subtitle "SPORTS ART"
- Decorative gold underline accent

**Typography**:
- BCS: Arial Bold (22pt, weight 900, 4px letter-spacing)
- Sports Art: Georgia Semi-Bold (12pt, weight 600, 3px letter-spacing)

**Best For**: Modern, achievement-focused branding. Works well in headers and hero sections.

---

### Option 2: Shield/Badge Design
**File**: `logo-option-2.svg`

**Design Elements**:
- Traditional shield shape with gradient fill
- BCS monogram centered in shield with gold accent
- Side-by-side "SPORTS" and "ART" stacked layout
- Small star detail for authenticity seal

**Typography**:
- BCS (in shield): Impact (14pt, 2px letter-spacing)
- Sports/Art: Oswald Bold (16pt, weight 700, 2px letter-spacing)

**Best For**: Premium collector's pieces, certificates of authenticity, and traditional sports memorabilia branding.

---

### Option 3: Circular Emblem with Script
**File**: `logo-option-3.svg`

**Design Elements**:
- Classic circular emblem with double-ring design
- BCS monogram in filled garnet circle
- Elegant Georgia serif for brand name
- "EST. CHAMPIONSHIP LEGACY" tagline with decorative flourish
- Curved underline accent

**Typography**:
- BCS (in circle): Times New Roman Bold (20pt)
- Brand name: Georgia Semi-Bold (18pt, 1px letter-spacing)
- Tagline: Georgia Italic (9pt, 2px letter-spacing)

**Best For**: Sophisticated branding, letterheads, premium packaging, and formal communications.

---

### Option 4: Modern Geometric with Split Design
**File**: `logo-option-4.svg`

**Design Elements**:
- Custom geometric "B" letterform
- Modern diagonal separator line in gold
- Ultra-wide letter-spacing for contemporary feel
- Minimalist dot accents
- Clean sans-serif typography

**Typography**:
- BCS: Helvetica Heavy (20pt, weight 800, 5px letter-spacing)
- Sports Art: Helvetica Regular (10pt, weight 400, 4px letter-spacing)

**Best For**: Digital platforms, mobile apps, modern web design, and social media presence.

---

### Option 5: Classic Vintage Sports Style
**File**: `logo-option-5.svg`

**Design Elements**:
- Banner ribbon design reminiscent of 1950s-70s sports branding
- Athletic-style bold typography
- Vintage star accents on both sides
- "EST. 2013" establishment date
- Strong horizontal composition

**Typography**:
- BCS (in banner): Impact (18pt, weight 900, 6px letter-spacing)
- Sports Art: Arial Semi-Bold (10pt, weight 600, 3px letter-spacing)
- Established: Arial (6pt, 1px letter-spacing)

**Best For**: Retro sports aesthetic, vintage-inspired merchandise, classic sports memorabilia collections.

---

## Implementation Guide

### To Use a Logo Option:

1. **In Header Component** (`src/components/layout/Header.tsx`):
   Replace lines 30-40 with:
   ```tsx
   <Link to="/" className="flex items-center" onClick={handleNavigate}>
     <img 
       src="/logos/logo-option-1.svg" 
       alt="BCS Sports Art" 
       className="h-10"
     />
   </Link>
   ```

2. **For Dark Backgrounds**:
   All logos work on light backgrounds. For dark backgrounds, consider inverting the garnet and gold colors or using the logo at reduced opacity.

3. **Responsive Sizing**:
   - Desktop header: height 40-48px
   - Mobile header: height 32-36px
   - Footer: height 60-80px
   - Favicon: Create 32x32px and 64x64px versions

### SVG Benefits:
- Infinite scalability without quality loss
- Small file size (2-4KB per logo)
- Easy color customization via CSS
- Support for modern browsers
- Retina-ready for high-DPI displays

## Recommendations

**Most Versatile**: Option 3 (Circular Emblem) - Works across all contexts from formal to casual

**Most Modern**: Option 4 (Geometric) - Best for digital-first brand presence

**Most Traditional**: Option 2 (Shield) - Perfect for sports memorabilia authenticity

**Most Accessible**: Option 1 (Bold Stacked) - Clear, easy to read at any size

**Most Distinctive**: Option 5 (Vintage) - Unique personality that stands out

## Next Steps

1. Review all 5 options
2. Test your preferred option(s) in the actual site header
3. Consider A/B testing with customers if uncertain
4. Create favicon and social media versions of chosen logo
5. Update brand guidelines documentation

All logos maintain FSU's garnet and gold color scheme and professional sports memorabilia aesthetic.
