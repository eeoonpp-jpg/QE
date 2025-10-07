# QE Gift Delivery Service - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from premium gift and e-commerce platforms like **Goldbelly**, **The Sill**, and **Etsy** - focusing on emotional storytelling, product presentation, and seamless gift-giving experiences. The design emphasizes warmth, connection, and premium quality to resonate with international users sending heartfelt gifts across borders.

## Core Design Principles
1. **Emotional Connection**: Every element should evoke feelings of love, care, and closeness despite physical distance
2. **Premium Simplicity**: Elegant without being cold, sophisticated without being intimidating
3. **Trust & Clarity**: Clear product presentation and transparent ordering process for international users

## Color Palette

### Light Mode (Primary)
- **Primary Brand**: 25 45% 85% (Soft ivory-rose)
- **Secondary**: 30 35% 75% (Warm beige-peach)
- **Accent Rose**: 350 60% 70% (Gentle rose for CTAs)
- **Text Primary**: 25 15% 25% (Warm dark brown)
- **Text Secondary**: 25 10% 50% (Muted brown)
- **Background**: 30 40% 98% (Creamy white)
- **Card Background**: 0 0% 100% (Pure white with subtle shadow)

### Dark Mode
- **Background**: 25 12% 12% (Deep warm charcoal)
- **Card Background**: 25 10% 18% (Elevated warm gray)
- **Text Primary**: 30 40% 95% (Warm cream)
- **Accent Rose**: 350 55% 75% (Lighter rose for contrast)

## Typography
- **Primary Font**: 'Cormorant Garamond' (serif) - for headlines and emotional messaging
- **Secondary Font**: 'Inter' (sans-serif) - for body text, forms, and UI elements
- **Hero Headline**: text-5xl to text-7xl, font-light, tracking-tight
- **Section Titles**: text-3xl to text-4xl, font-normal
- **Product Names**: text-xl to text-2xl, font-medium
- **Body Text**: text-base, leading-relaxed
- **Form Labels**: text-sm, font-medium, uppercase tracking-wide

## Layout System
**Tailwind Spacing Primitives**: Use 4, 8, 12, 16, 20, 24, 32 units consistently
- Section padding: py-20 md:py-32
- Container max-width: max-w-7xl
- Card spacing: gap-8 md:gap-12
- Form spacing: space-y-6

## Component Library

### Hero Section
- Full-width hero with soft gradient background (ivory to soft peach)
- Centered emotional tagline in Cormorant Garamond
- Subtle decorative element (heart outline or delicate floral accent)
- Gentle scroll indicator
- Height: min-h-[70vh]

### Gift Set Cards (4 products)
- Grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-4
- Soft shadow on hover: hover:shadow-xl transition-shadow
- Image aspect ratio: aspect-[3/4]
- Product name in Cormorant, price in Inter
- "Send Gift" button with accent rose color
- Composition list with subtle bullet points
- Card background: white with border border-rose-100

### About Section
- Centered text block with max-w-3xl
- Quote-style typography for brand message
- Soft background with subtle pattern or texture
- Decorative divider lines in rose tone

### Order Form
- Clean two-column layout on desktop, single column on mobile
- Input fields with soft borders (border-rose-200)
- Focus states with rose accent ring
- Dropdown with custom styling matching brand
- Message card textarea with gentle rounded corners
- Submit button: Large, prominent, accent rose background
- Field labels: Uppercase, tracking-wide, text-sm

### Admin Dashboard
- Clean table layout with alternating row backgrounds
- Header with logout button
- Order cards on mobile, table on desktop
- Status indicators with soft color coding
- Search/filter functionality with subtle styling

## Images
**Hero Section**: Use a lifestyle image showing someone holding a beautiful wrapped gift or flower bouquet, soft focus, warm lighting. Image should convey emotional connection and premium quality.

**Product Cards**: Each of the 4 gift sets requires a high-quality product photo:
1. QE Original Set: Large flower bouquet with chocolate and diffuser arranged elegantly
2. Luxury Edition: Charcoal robe draped with candle, tea, and body scrub displayed
3. Wine & Rose Package: Wine bottle with roses and chocolates, romantic setup
4. 100 Roses Bouquet: Stunning arrangement of red/pink roses, premium presentation

Images should have consistent lighting, soft natural tones, and professional styling.

## Interactions & Animations
- Minimal, purposeful animations only
- Card hover: Gentle lift with shadow transition (duration-300)
- Button hover: Subtle scale and brightness shift
- Form focus: Smooth ring appearance
- Page transitions: Gentle fade-ins for sections on scroll (intersection observer)
- No distracting or excessive motion

## Responsive Breakpoints
- Mobile: < 768px (single column, stacked layouts)
- Tablet: 768px - 1024px (2-column grids)
- Desktop: > 1024px (full 4-column product grid)
- Form: 2-column on lg:, single column on mobile

## Accessibility
- WCAG AA contrast ratios maintained
- Focus indicators visible and styled
- Form labels properly associated
- Alt text for all product images
- Keyboard navigation fully supported
- Dark mode toggle respects system preference