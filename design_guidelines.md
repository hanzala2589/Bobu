# DoBu Martial Arts - Design Guidelines

## Design Approach

**Reference-Based Strategy**: Drawing inspiration from premium fitness platforms (Equinox, F45 Training) combined with modern SaaS clarity (Linear, Notion) to balance energetic martial arts aesthetics with information-dense content presentation.

## Typography System

**Hierarchy:**
- Hero Headlines: Bold, impactful display font at 3xl-6xl scale, uppercase tracking for martial arts intensity
- Page Titles: 2xl-4xl, semi-bold weight
- Section Headers: xl-2xl, medium weight
- Body Text: base-lg, regular weight with increased line-height (1.7) for readability
- Table Content: sm-base, tabular-nums for pricing alignment
- CTAs: base-lg, semi-bold, uppercase with letter-spacing

**Font Pairing**: Use a strong sans-serif family (via Google Fonts) for all text to maintain martial arts edge and modern cleanliness.

## Layout System

**Spacing Primitives**: Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- Component padding: p-6 to p-8
- Section spacing: py-16 to py-24
- Grid gaps: gap-6 to gap-8
- Container max-width: max-w-7xl

## Page-Specific Layouts

### Homepage
- Full-width hero section (h-[600px] lg:h-[700px]) with dramatic martial arts action photography
- Overlay: Dark gradient (top-to-bottom) for text readability
- Hero CTAs: Two-button layout with blurred glass-morphism backgrounds
- Three-column feature grid introducing martial arts disciplines
- Stats bar: Four-column layout showcasing gym metrics (years operating, members, classes, instructors)
- Final CTA section with asymmetric layout

### Martial Arts We Teach
- Alternating two-column layouts (image-text, text-image) for each discipline
- Each discipline gets full section treatment with large photography
- Sticky sidebar navigation for quick discipline jumping on desktop

### Membership & Prices
- Hero section with membership benefits overview
- Two pricing tables side-by-side on desktop, stacked on mobile
- Tables: Striped rows, bold headers, hover states on rows
- Highlighted "Most Popular" membership with border accent
- Large "Create Account" and "Purchase Membership" buttons below tables

### Class Timetable
- Full-width responsive table with fixed first column (time slots)
- Day columns with equal width distribution
- Color-coded cells by martial art type (subtle backgrounds)
- Desktop: Full grid visible, Mobile: Horizontal scroll with sticky time column
- Table header: Bold with subtle background differentiation

### Instructors
- Three-column card grid (single column mobile)
- Large circular profile photos (w-48 h-48)
- Instructor name as card header
- Credentials displayed as badge-style pills
- Bio text in compact paragraph format

### Create Account / Dashboard
- Split layout: Left side registration form, right side benefits/imagery
- Dashboard: Card-based layout showing membership status, upcoming classes grid, quick actions
- Form inputs: Full-width with clear labels, generous padding (p-4)

### Social/Community
- Forum posts in card format with avatar, timestamp, preview text
- Two-column layout: Main feed (2/3 width) + sidebar with social links and trending topics (1/3 width)
- Social media buttons: Large icon-first cards with platform colors

### Contact
- Two-column split: Contact form (left), Map + info (right)
- Form with floating labels and validation states
- Map embed: 400px height minimum

## Component Library

### Navigation
- Sticky header with logo left, nav links center, CTA button right
- Mobile: Hamburger menu with full-screen overlay
- Transparent on hero, solid background on scroll

### Buttons
- Primary: Large pill-shaped (rounded-full), px-8 py-4
- Secondary: Outlined variant with same dimensions
- Glass-morphism for hero overlays: backdrop-blur-md with semi-transparent backgrounds

### Cards
- Elevated with shadow-lg, rounded-xl corners
- Padding: p-6 to p-8
- Hover: Subtle lift transform and shadow enhancement

### Tables
- Bordered layout with rounded-t-lg on header
- Alternating row backgrounds for readability
- Mobile: Transform to stacked cards for complex tables, horizontal scroll for timetable

### Forms
- Floating label pattern for modern feel
- Input fields: border-2, rounded-lg, p-4, focus ring states
- Validation: Inline messages with icons

### Footer
- Three-column layout: Gym info, Quick links, Social + Contact
- Dark background treatment
- Social icons: Circular with hover scale effect

## Images Strategy

**Hero Images:**
- Homepage: Dynamic martial arts action shot (high kick, grappling, or sparring)
- Martial Arts pages: Discipline-specific action photography
- All heroes: High-contrast, slightly desaturated for text overlay readability

**Supporting Images:**
- Instructor profiles: Professional headshots, circular crop
- Discipline sections: Mix of training shots and technique demonstrations
- Use 16:9 ratio for consistency across feature cards

**Placement:**
- Homepage hero: Full-width background image
- Discipline sections: Large images at 50% width in two-column layouts
- Instructor cards: Centered circular images at top of cards
- Social proof: Small badge/logo images for certifications

## Accessibility Implementation

- Semantic HTML5 structure throughout
- ARIA labels on all interactive elements
- Alt text for all images (descriptive for content, decorative marked appropriately)
- Keyboard navigation support with visible focus states
- Minimum touch target size: 44x44px
- Color contrast ratios meeting WCAG AA standards

## Animation Philosophy

**Minimal and Purposeful:**
- Entrance animations: Subtle fade-up on scroll for section reveals
- Navigation: Smooth scroll behavior
- Hover states: Scale transforms (1.05) and shadow enhancements
- Page transitions: None (instant for performance)
- Avoid distracting motion - maintain martial arts discipline and focus

This design creates an energetic yet professional martial arts gym experience that balances promotional impact with functional information delivery.