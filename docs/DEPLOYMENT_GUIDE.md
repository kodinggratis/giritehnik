# Giri Tehnik - Deployment & Customization Guide

## 🚀 Quick Start

### Installation
```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

## 🔧 Customization Guide

### 1. Update Business Information

**File**: `app/layout.tsx`
```typescript
// Update metadata
export const metadata: Metadata = {
  title: 'Your Title Here',
  description: 'Your description',
  keywords: 'your, keywords, here',
}

// Update schema markup (phone, address, coordinates)
const schemaMarkup = {
  telephone: '+62XXXXXXXXXXX',
  address: {
    streetAddress: 'Your Street',
    addressLocality: 'Your City',
    addressRegion: 'Your Province',
    postalCode: 'XXXXX',
  },
  geo: {
    latitude: X.XXXX,
    longitude: X.XXXX,
  },
}
```

### 2. Update Brand Colors

**File**: `app/globals.css`
```css
:root {
  --primary: #0B3C5D;      /* Change to your primary color */
  --secondary: #2ECC71;    /* Change to your secondary color */
  --accent: #E67E22;       /* Change to your accent color */
  --background: #F9F9F9;   /* Change to your background */
  --foreground: #1a1a1a;   /* Change to your text color */
}
```

### 3. Update Contact Information

**File**: `components/sticky-header.tsx`
```typescript
const handleWhatsApp = () => {
  window.open(`https://wa.me/6281999300587?text=${message}`, '_blank')
  // Replace 6281999300587 with your WhatsApp number
}
```

**Files to update phone number**:
- `components/sticky-header.tsx`
- `components/hero-section.tsx`
- `components/map-section.tsx`
- `components/contact-section.tsx`
- `components/footer.tsx`

### 4. Update Services

**File**: `components/service-grid.tsx`
```typescript
const services = [
  {
    id: 'ac',
    title: 'Service AC Panggilan',
    subtitle: 'Bali - Denpasar - Badung - Gianyar',
    keywords: 'Tukang AC terdekat di Canggu Bali, AC mati total',
    description: 'Your service description',
    icon: Wind,
    color: 'from-blue-500 to-cyan-500',
  },
  // Add or modify services here
]
```

### 5. Update Customer Reviews

**File**: `components/reviews-section.tsx`
```typescript
const reviews = [
  {
    name: 'Customer Name',
    location: 'City, Region',
    rating: 5,
    title: 'Review Title',
    text: 'Review text here...',
    service: 'Service Name',
  },
  // Add more reviews
]
```

### 6. Update Service Area Coverage

**File**: `components/service-grid.tsx`
```typescript
// Update the coverage areas section with your service areas
const coverageAreas = {
  'Area 1': ['Sub-area 1', 'Sub-area 2', 'Sub-area 3'],
  'Area 2': ['Sub-area 1', 'Sub-area 2', 'Sub-area 3'],
  'Area 3': ['Sub-area 1', 'Sub-area 2', 'Sub-area 3'],
}
```

### 7. Update Map Embedding

**File**: `components/map-section.tsx`
```html
<iframe
  src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
  width="100%"
  height="100%"
/>
```

To get your embed code:
1. Go to Google Maps
2. Find your business location
3. Click "Share" > "Embed a map"
4. Copy the iframe src URL

### 8. Update Hero Image

**File**: `components/hero-section.tsx`
```typescript
<Image
  src="/your-image.png"  // Replace with your image path
  alt="Your alt text"
  fill
  className="object-cover"
  priority
/>
```

Upload your image to `/public/` directory and reference it in the Image component.

## 🎨 Tailwind CSS Customization

### Add New Colors
Edit `app/globals.css`:
```css
@theme inline {
  --color-custom-color: #XXXXXX;
}
```

Then use in components:
```tsx
<div className="bg-custom-color">Content</div>
```

### Spacing Scale
- Predefined: `p-4`, `m-8`, `gap-6`
- Responsive: `md:p-8`, `lg:p-12`

### Breakpoints
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

## 📱 Testing Checklist

### Desktop Testing
- [ ] Chrome/Chromium
- [ ] Firefox
- [ ] Safari
- [ ] Edge

### Mobile Testing
- [ ] iPhone 12/13/14/15
- [ ] Samsung Galaxy S21+
- [ ] Tablet (iPad, Galaxy Tab)
- [ ] Landscape orientation

### Functionality Testing
- [ ] All buttons work
- [ ] WhatsApp links function correctly
- [ ] Contact form submits
- [ ] Map loads properly
- [ ] Images load
- [ ] Links navigate correctly

### SEO Testing
- [ ] Meta title displays correctly
- [ ] Meta description appears
- [ ] Schema markup validates (schema.org)
- [ ] Sitemap generates
- [ ] Robots.txt configured

## 📊 Deployment to Vercel

### Step 1: Connect GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git push origin main
```

### Step 2: Deploy
1. Go to [vercel.com](https://vercel.com)
2. Click "Import Project"
3. Select your GitHub repository
4. Click "Deploy"

### Step 3: Set Domain
1. Go to "Domains" in Vercel dashboard
2. Add your custom domain
3. Configure DNS records

### Environment Variables
Add to Vercel dashboard if needed:
```
NEXT_PUBLIC_GA_ID=your-google-analytics-id
NEXT_PUBLIC_CONTACT_EMAIL=your-email@example.com
```

## 🔐 Security Best Practices

1. **Hide sensitive data** - Don't commit API keys
2. **Use environment variables** - For all configuration
3. **Enable HTTPS** - Automatic on Vercel
4. **Set security headers** - Add in next.config.mjs
5. **Validate forms** - Server-side validation

## 📈 Analytics Setup

### Google Analytics 4
1. Create GA4 property
2. Get measurement ID
3. Add to environment variables
4. Implement tracking in layout.tsx

### Google Search Console
1. Add property
2. Verify ownership (DNS/HTML file)
3. Submit XML sitemap
4. Monitor search performance

### Google My Business
1. Create/claim business
2. Verify location
3. Add business info
4. Encourage reviews
5. Post updates regularly

## 🎯 SEO Optimization Checklist

- [ ] Title tags (50-60 characters)
- [ ] Meta descriptions (150-160 characters)
- [ ] H1 tags (one per page)
- [ ] H2/H3 tags (proper hierarchy)
- [ ] Image alt text
- [ ] Internal linking
- [ ] Schema markup
- [ ] Sitemap.xml
- [ ] Robots.txt
- [ ] Mobile responsive
- [ ] Core Web Vitals optimized
- [ ] Google My Business verified
- [ ] Local citations added

## 🚀 Performance Optimization

### Image Optimization
- Use Next.js Image component
- Compress images before upload
- Use modern formats (WebP)
- Set appropriate sizes attribute

### CSS Optimization
- Tailwind purges unused CSS
- Minimal external dependencies
- CSS-in-JS avoided
- Preload critical resources

### JavaScript Optimization
- Code splitting enabled
- Lazy loading for images
- Client-side rendering where needed
- Minimize third-party scripts

## 📝 Maintenance Guide

### Regular Tasks
- **Weekly**: Check Google Search Console for errors
- **Monthly**: Review analytics data
- **Quarterly**: Update content and offers
- **Annually**: Review and update service areas

### Content Updates
1. Update pricing if needed
2. Add seasonal services
3. Update testimonials
4. Refresh photos
5. Update hours/availability

### Backup Strategy
1. GitHub repository (version control)
2. Database backups (if applicable)
3. Image backups
4. Configuration backups

## 🆘 Troubleshooting

### Build Issues
```bash
# Clear cache and rebuild
rm -rf .next
pnpm build
```

### WhatsApp Link Not Working
- Check phone number format (international)
- Ensure no extra spaces
- Test in different browsers
- Check WhatsApp Web is accessible

### Images Not Loading
- Check image path in public/
- Verify image file exists
- Check alt text is present
- Test on different devices

### SEO Issues
- Run through Google Search Console
- Check robots.txt and sitemap
- Verify schema markup
- Test mobile friendliness

## 📞 Support Resources

- **Next.js Docs**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Vercel Docs**: https://vercel.com/docs
- **Google Search Console**: https://search.google.com/search-console
- **Schema.org**: https://schema.org/

## 🎓 Learning Resources

- Web Dev: https://web.dev
- MDN Web Docs: https://developer.mozilla.org
- SEO Guide: https://developers.google.com/search
- Performance: https://web.dev/performance

---

**Questions?** Check the SEO_OPTIMIZATION.md and IMPLEMENTATION_SUMMARY.md files for more details.
