# Portfolio Website Design Guidelines for Geetika Hanumara

## Design Approach

**Selected Approach**: Design System with Professional Portfolio References
- Drawing inspiration from Linear's clean typography and GitHub's professional aesthetic
- Focus on clarity, readability, and showcasing technical expertise
- Minimal, modern design that lets content shine while maintaining visual interest

## Core Design Principles

1. **Professional Minimalism**: Clean layouts with purposeful use of whitespace
2. **Content Hierarchy**: Clear visual distinction between sections and information types
3. **Technical Credibility**: Design that reflects engineering precision and attention to detail
4. **Scannable Information**: Easy-to-digest content presentation for recruiters

## Color Palette

### Dark Mode (Primary)
- **Background**: 
  - Primary: 220 15% 8% (deep slate)
  - Secondary: 220 15% 12% (card backgrounds)
  - Elevated: 220 15% 16% (hover states)
- **Primary Accent**: 210 100% 60% (vibrant blue - for CTAs, links)
- **Secondary Accent**: 270 75% 65% (purple - for highlights, badges)
- **Text**: 
  - Primary: 0 0% 95%
  - Secondary: 0 0% 70%
  - Muted: 0 0% 50%

### Light Mode
- **Background**:
  - Primary: 0 0% 100%
  - Secondary: 220 15% 98%
- **Primary Accent**: 210 90% 50%
- **Text**: 
  - Primary: 220 15% 15%
  - Secondary: 220 10% 40%

## Typography

**Font Families**:
- **Headings**: Inter (700, 600, 500 weights)
- **Body**: Inter (400, 500 weights)
- **Code/Technical**: JetBrains Mono (for skill tags, technical details)

**Hierarchy**:
- **Hero Title**: 4xl-6xl, font-bold (Your name)
- **Section Headings**: 3xl-4xl, font-semibold
- **Subsection Headings**: xl-2xl, font-semibold
- **Body Text**: base-lg, font-normal
- **Small Text**: sm, font-medium

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Tight spacing: 2-4 units
- Standard spacing: 8-12 units
- Section spacing: 20-24 units (py-20 to py-24)

**Container Strategy**:
- Max width: max-w-6xl for main content
- Max width: max-w-4xl for text-heavy sections
- Full width for hero and footer

**Grid Systems**:
- Skills: 3-4 column grid on desktop (grid-cols-2 md:grid-cols-3 lg:grid-cols-4)
- Projects: 2 column grid on desktop (md:grid-cols-2)
- Single column for experience/education timeline

## Component Library

### Navigation
- Fixed top navigation with blur backdrop
- Logo/name on left, navigation links center/right
- Smooth scroll behavior between sections
- Mobile: Hamburger menu with slide-in drawer

### Hero Section
- **Layout**: Centered, full viewport height (min-h-screen)
- **Content**: Name as large heading, current title/role, brief tagline
- **CTAs**: Primary button (Contact/Resume), Secondary button (View Projects)
- **Visual Element**: Abstract gradient mesh background (blues/purples) or geometric pattern overlay
- **No hero image needed** - focus on typography and abstract visuals

### Skills Section
- **Layout**: Grid of skill categories as cards
- **Card Design**: Dark elevated background, subtle border, rounded corners (rounded-lg)
- **Badges**: Individual skills as pill-shaped badges with mono font
- **Grouping**: By category (Languages, Web Dev, Database, Cloud, ML, etc.)
- **Visual Treatment**: Icons from Heroicons for each category

### Projects Showcase
- **Layout**: 2-column grid with cards
- **Card Components**:
  - Project title (text-xl, font-semibold)
  - Tech stack badges (small pills with mono font)
  - 3-4 bullet points of key achievements
  - Hover effect: Subtle lift and glow
- **Order**: Most recent/impressive first

### Experience & Education
- **Layout**: Timeline design with vertical line
- **Cards**: Company/university name, role/degree, dates, bullet achievements
- **Visual**: Timeline dots with accent color, connecting line

### Certifications & Volunteering
- **Layout**: Compact grid or list format
- **Cards**: Minimal design, icon + title + issuing organization
- **Badges**: Small accent-colored indicators

### Contact/Footer
- **Three-column layout**:
  - Column 1: Quick links (About, Projects, Experience)
  - Column 2: Contact info (Email, LinkedIn, Phone with icons)
  - Column 3: Social proof (Certifications count, Projects count)
- **Bottom**: Copyright, built with tech stack mention
- **Background**: Slightly darker than page background

## Animations

Use sparingly and subtly:
- **Scroll Fade-In**: Sections fade in as they enter viewport (opacity + slight translate)
- **Hover States**: Subtle scale (1.02) and shadow changes on cards
- **Navigation**: Smooth scroll behavior
- **No complex animations** - keep it professional

## Images

### No Large Hero Image
Instead, use abstract visual elements:
- Gradient mesh background with blues/purples
- Subtle geometric patterns
- CSS-based particle effects (optional enhancement)

### Project Thumbnails (if adding later)
- Placeholder: 16:9 aspect ratio rectangles with gradient
- Actual images: Screenshots of project UIs
- Position: Top of project cards with rounded-t-lg

## Accessibility & Interaction

- **Focus States**: Clear outline with accent color
- **Contrast**: WCAG AA compliant text contrast
- **Dark Mode**: Primary mode with light mode toggle
- **Keyboard Navigation**: Full keyboard accessibility
- **Link States**: Underline on hover, accent color

## Responsive Breakpoints

- **Mobile (< 768px)**: Single column, stacked layout, larger touch targets
- **Tablet (768px - 1024px)**: 2-column grids, compact navigation
- **Desktop (> 1024px)**: Full layouts, 3-4 column grids

## Content Strategy

- **Hero**: Immediate value proposition - "Software Engineer specializing in Full-Stack Development & Cloud Solutions"
- **About (Brief)**: 2-3 sentences before skills section
- **Projects**: Lead with most impressive technical achievements
- **Experience**: Focus on quantifiable impacts (40% improvement, 25% reduction)
- **CTA Strategy**: Resume download and LinkedIn prominently placed

This portfolio balances professional credibility with modern design, creating a memorable impression while maintaining technical authenticity.