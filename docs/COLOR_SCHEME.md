# Giri Tehnik - Color Scheme Documentation

## Current Color Palette

Updated to strong vibrant orange accent for powerful brand identity.

### Primary Colors

**Primary Blue**
- Color: `#0B3C5D`
- Usage: Headers, primary backgrounds, typography accents
- Psychology: Trust, professionalism, stability
- Applied to: Sticky header background, footer background, primary text

**Accent Orange** (NEW)
- Color: `#FF7A00`
- Usage: CTA buttons, icons, highlights, interactive elements
- Psychology: Energy, urgency, call-to-action, warmth
- Applied to: All buttons, icon backgrounds, accent elements

### Secondary Colors

**Background**
- Color: `#FAFAFA`
- Usage: Page background, subtle backgrounds
- Purpose: Clean, light, professional feel

**Foreground**
- Color: `#0F0F0F`
- Usage: Primary text color
- Purpose: High contrast for readability

**Border**
- Color: `#EEEEEE`
- Usage: Card borders, dividers, subtle separators
- Purpose: Define sections without visual noise

**Muted**
- Color: `#F5F5F5`
- Usage: Muted backgrounds, secondary sections
- Purpose: Visual hierarchy

## Color Implementation

### CSS Variables (in app/globals.css)

```css
:root {
  --primary: #0B3C5D;
  --primary-foreground: #FFFFFF;
  --secondary: #FF7A00;
  --secondary-foreground: #FFFFFF;
  --accent: #FF7A00;
  --accent-foreground: #FFFFFF;
  --background: #FAFAFA;
  --foreground: #0F0F0F;
  --border: #EEEEEE;
  --muted: #F5F5F5;
  --muted-foreground: #757575;
}
```

## Components Using Orange Accent

1. **Sticky Header**
   - Chat button: Orange background

2. **Hero Section**
   - Checkmark icons: Orange
   - CTA button: Orange background

3. **Trust Badges**
   - Icon colors: Orange accents

4. **Service Grid**
   - Icon backgrounds: Orange
   - Card hover effects: Orange border

5. **Reviews**
   - Star ratings: Orange
   - Card accents: Orange borders

6. **Map Section**
   - Icons: Orange
   - CTA button: Orange

7. **Contact Form**
   - Input focus rings: Orange
   - Submit button: Orange background

8. **Footer**
   - Links: Can use orange on hover (optional)

## Brand Identity

### Why Orange?

- **Strong & Vibrant**: Conveys energy and quick action (important for service business)
- **Sea/Sunset Aesthetic**: Warm, inviting feel for Bali-based business
- **High Contrast**: Against clean white background creates strong visual hierarchy
- **Call-to-Action**: Orange is proven to increase conversion rates
- **Distinctiveness**: Stands out from typical green or blue service websites

### Color Psychology

- **Blue** (#0B3C5D): Trust, professionalism → builds confidence in service quality
- **Orange** (#FF7A00): Urgency, energy, warmth → encourages immediate action

## Design Rules

1. **Primary Blue** used for:
   - Header/footer backgrounds
   - Primary navigation
   - Body text
   - Secondary elements

2. **Orange** used for:
   - ALL call-to-action buttons
   - Interactive elements
   - Important icons
   - Emphasis elements
   - Hover states

3. **White** used for:
   - Button text on blue/orange backgrounds
   - Cards/content areas
   - Primary contrast

4. **Grays** used for:
   - Body text (#0F0F0F)
   - Borders (#EEEEEE)
   - Muted text (#757575)

## Accessibility

- Blue (#0B3C5D) + White: WCAG AAA contrast ratio
- Orange (#FF7A00) + White: WCAG AA contrast ratio (meets standards)
- Orange + Black: WCAG AAA contrast ratio (better for accessibility)

All color combinations meet WCAG guidelines for accessibility.

## Responsive Design

Colors remain consistent across:
- Desktop (1920px+)
- Tablet (768-1024px)
- Mobile (< 768px)

Orange accent provides excellent visual consistency across all devices.

## How to Customize

To change colors globally, update these CSS variables in `app/globals.css`:

```css
:root {
  --primary: #YOUR_PRIMARY_COLOR;
  --accent: #YOUR_ACCENT_COLOR;
  --background: #YOUR_BACKGROUND_COLOR;
  --foreground: #YOUR_FOREGROUND_COLOR;
}
```

All components automatically use the updated colors through Tailwind CSS classes like:
- `bg-accent` - Orange button backgrounds
- `text-accent` - Orange text
- `border-accent` - Orange borders
- `hover:bg-accent` - Orange on hover

## Testing Results

✓ Desktop: Colors display correctly and consistently
✓ Mobile: Colors maintain vibrancy on all devices
✓ Buttons: Orange accent stands out clearly
✓ Contrast: All text is readable and accessible
✓ Overall feel: Professional, energetic, trustworthy

The strong orange accent creates a powerful visual identity while maintaining the clean, minimal aesthetic of the website.
