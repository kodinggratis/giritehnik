# Motion Animations Guide - Giri Tehnik Website

## Overview

Website Giri Tehnik sekarang dilengkapi dengan smooth motion animations menggunakan **Framer Motion** library. Semua animasi dirancang untuk meningkatkan user experience dan engagement tanpa mengorbankan performance.

---

## Animasi yang Diterapkan

### 1. Hero Section Animations

**Fade & Slide In Effect**
- Headline, subheading, dan trust points fade in dari bawah secara bertahap
- Staggered children animation (0.1s delay between items)
- Duration: 0.8s dengan ease-out timing
- Triggered on: Initial page load & when scrolling into view

**Image Scale Animation**
- Hero image scales up dari 0.95 hingga 1 saat di-load
- Opacity fade in bersamaan dengan scale
- Memberikan depth effect pada hero section

**Button Interactions**
- Hover: Scale 1.05 (grow slightly)
- Tap/Click: Scale 0.95 (press down effect)
- Smooth transition dengan spring physics

---

### 2. Service Grid Card Animations

**Staggered Card Entry**
- Cards fade in & slide up dengan delay progresif
- First card: 0s delay, second: 0.1s, third: 0.2s, etc
- Creates smooth cascade effect

**Card Hover Effects**
- Y-axis movement: -8px (lift effect)
- Box shadow: 0 20px 40px rgba(255, 122, 0, 0.1)
- Orange glow effect saat hover
- Icon background color change + scale 1.1

**Interactive Touch**
- Scale 0.98 saat di-tap (press effect)
- Smooth easing dengan duration 0.3s

---

### 3. Workflow Section Animations

**Step Number Circle Bounce**
- Number circle menggunakan spring physics
- Hover: Scale 1.1 + rotate 5 degrees
- Stiffness: 300 untuk responsive bounce effect
- Visual feedback yang engaging

**Step Entry Animation**
- Each step fades in & slides up
- Delay: index * 0.2s untuk sequential effect
- Viewport-triggered (once: true)

---

### 4. Review Cards Animations

**Card Pop In Effect**
- Scale animation: 0.95 → 1
- Opacity: 0 → 1
- Staggered with delay: index * 0.1s

**Hover Border & Shadow**
- Border color animates to orange (#FF7A00)
- Box shadow: 0 10px 30px rgba(255, 122, 0, 0.1)
- Smooth color transition

---

### 5. Trust Badges Animations

**Icon Spin & Grow**
- Icons scale up dengan spring animation saat hover
- Rotate 10 degrees untuk playful effect
- Icons pop in dengan scale: 0.8 → 1

**Number Counter Animation**
- Numbers fade in dengan staggered timing
- Creates rhythm across all badges
- Continuous motion draws attention to metrics

---

### 6. Sticky Header Animations

**Navigation Links**
- Scale 1.05 on hover (grow effect)
- Scale 0.95 on tap (press effect)
- Smooth transition

**CTA Button**
- Scale 1.05 on hover
- Orange shadow: 0 10px 20px rgba(255, 122, 0, 0.3)
- Interactive feedback dengan tap animation

---

## Motion Principles Used

### 1. Entrance Animations
- **Fade In**: Opacity 0 → 1
- **Slide Up**: Y: 20px → 0
- **Scale**: 0.95 → 1 (subtle grow)

### 2. Hover Effects
- **Scale**: 1 → 1.05 (10% grow)
- **Shadow**: Adding depth with orange glow
- **Color**: Background & border color changes

### 3. Exit/Tap Animations
- **Scale Down**: 1 → 0.95 (press effect)
- **Instant Feedback**: Immediate visual response

### 4. Physics
- **Spring**: stiffness: 300 untuk bounce effect
- **Easing**: ease-out for natural deceleration

---

## Technical Implementation

### Dependencies
```json
{
  "framer-motion": "^12.42.2"
}
```

### Component Updates

#### Hero Section
```tsx
<motion.h1
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true, amount: 0.3 }}
>
  Content
</motion.h1>
```

#### Service Cards
```tsx
<motion.a
  whileHover={{ y: -8, boxShadow: '...' }}
  whileTap={{ scale: 0.98 }}
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ delay: idx * 0.1 }}
>
  Card Content
</motion.a>
```

#### Button Interactions
```tsx
<motion.a
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Button
</motion.a>
```

---

## Viewport Triggered Animations

Semua section animations menggunakan `whileInView` untuk:
- Trigger animation saat element masuk viewport
- `once: true` - Animation hanya jalan sekali
- `amount: 0.3` - 30% of element visible untuk trigger

---

## Performance Optimization

1. **GPU Acceleration**: Transform & opacity animasi (best performance)
2. **will-change CSS**: Framer Motion handle automatically
3. **RequestAnimationFrame**: 60fps smooth animations
4. **Viewport Optimization**: Lazy animation trigger

---

## Browser Compatibility

✅ Chrome 60+
✅ Firefox 55+
✅ Safari 12+
✅ Edge 79+
✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## Customization Guide

### Change Animation Speed
```tsx
transition={{ duration: 0.8 }} // Increase untuk lebih slow
```

### Change Hover Scale
```tsx
whileHover={{ scale: 1.05 }} // Ubah dari 1.05 ke 1.1
```

### Change Orange Glow
```tsx
boxShadow: '0 20px 40px rgba(255, 122, 0, 0.1)'
// Ubah opacity (0.1 → 0.2) untuk lebih intense
```

### Disable Animation on Mobile
```tsx
viewport={{ once: true, amount: 0.3 }}
// Set amount lebih tinggi untuk mobile: amount: 0.5
```

---

## Testing Animations

1. Open website di browser
2. Scroll down smooth - lihat fade-in effects
3. Hover di service cards - lihat lift & glow effects
4. Klik buttons - lihat scale press effect
5. Test di mobile - semua animations tetap smooth

---

## Files Modified

- `components/hero-section.tsx` - Hero animations
- `components/service-grid.tsx` - Card animations
- `components/workflow-section.tsx` - Workflow step animations
- `components/reviews-section.tsx` - Review card animations
- `components/trust-badges.tsx` - Badge animations
- `components/sticky-header.tsx` - Header link & button animations

---

## Future Enhancement Ideas

1. Page transition animations
2. Scroll parallax effects
3. Animated counters for statistics
4. SVG path animations
5. Staggered text reveal animations
6. Animated background shapes

---

## Summary

Website sekarang memiliki:
✅ 6+ Framer Motion components
✅ Smooth entrance animations
✅ Interactive hover effects
✅ Professional touch interactions
✅ Performance optimized
✅ Mobile responsive animations
✅ Accessibility maintained

Animasi meningkatkan engagement dan membuat website terasa lebih premium dan modern!
