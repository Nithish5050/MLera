# MLera Linear Regression Platform - Design Guidelines

## Design Approach
**Reference-Based Approach**: Educational platform inspired by modern e-learning interfaces (Duolingo, Khan Academy) with Linear's clean aesthetics and Stripe's gradient treatments.

## Core Design Principles
- **Educational clarity**: Information hierarchy prioritizes learning flow
- **Interactive engagement**: Visualizations and controls feel responsive and tactile
- **Professional polish**: Production-ready quality matching top SaaS platforms

## Typography System

**Font Families**: 
- Primary: Inter or DM Sans (Google Fonts)
- Monospace: JetBrains Mono (for parameters/values)

**Hierarchy**:
- Hero/Section Titles: text-4xl to text-5xl, font-bold, gradient text treatment
- Section Headers: text-2xl to text-3xl, font-semibold
- Body Content: text-base to text-lg, font-normal
- UI Labels: text-sm, font-medium
- Captions: text-xs, font-normal

## Layout System

**Spacing Units**: Tailwind units of 4, 6, 8, 12, 16, 24
- Component padding: p-6 to p-8
- Section spacing: space-y-8 to space-y-12
- Card gaps: gap-6
- Container max-width: max-w-7xl

**Grid Structure**:
- Main content: Single column with max-w-4xl for readability
- Graph sections: grid-cols-1 md:grid-cols-2 for dual visualizations
- Hyperparameter controls: Vertical stack on mobile, horizontal on desktop

## Component Library

### Navbar
- Full-width with backdrop blur
- Logo left, navigation center, theme toggle + avatar right
- Links: "Home, Learning Path, Challenges, My Courses, Achievements, Buddy, Lexicon"
- Sticky positioning with border-b in light mode, elevated shadow in dark
- Height: h-16

### Progress Indicator
- Module counter (e.g., "2/5") with progress bar
- Purple gradient fill for completed portion
- Rounded ends, height h-2
- Display at page top below breadcrumbs

### Content Cards
- Rounded corners: rounded-xl to rounded-2xl
- Background with subtle gradient or solid based on theme
- Border in light mode, shadow in dark mode
- Padding: p-6 to p-8
- Numbered circular badges for sections (purple gradient background)

### Graph Containers
- White/dark card backgrounds with rounded-lg
- Aspect ratio 16:9 or square for dual graphs
- Placeholder: Border-2 dashed with centered text "Graph Visualization"
- Shadow-lg for depth

### Hyperparameter Controls
- **Sliders**: 
  - Full-width range inputs with custom purple track
  - Value display above or beside slider
  - Labels: text-sm font-medium
- **Dropdowns**: Rounded-lg with border, px-4 py-2
- **Buttons**: 
  - Primary: Purple gradient background, white text, rounded-lg, px-6 py-3
  - Secondary: Border with purple text, same sizing
  - Hover: Slight scale transform (scale-105), shadow increase

### Tables
- Full-width with rounded-lg container
- Header: Purple gradient background, white text, font-semibold
- Rows: Alternating backgrounds (subtle in dark mode)
- Cell padding: px-4 py-3
- Border-collapse with outer border radius

### Iteration Controls
- Horizontal button group with Previous/Next
- Center: Iteration count with slider below
- All buttons same height: h-10
- Gap-4 between elements

## Color Strategy (Theme-Specific)

**Purple Gradient Base**: 
- Primary: from-purple-600 to-pink-600
- Secondary: from-purple-500 to-pink-500
- Text gradients: bg-gradient-to-r bg-clip-text text-transparent

**Light Mode**:
- Background: bg-gray-50
- Card backgrounds: bg-white
- Text: text-gray-900
- Borders: border-gray-200

**Dark Mode**:
- Background: bg-gray-900
- Card backgrounds: bg-gray-800
- Text: text-gray-100
- Borders: border-gray-700

**Accent Colors**:
- Success: green-500
- Warning: yellow-500
- Info: blue-500

## Responsive Breakpoints
- Mobile: Default (single column)
- Tablet: md: (dual graphs, horizontal controls)
- Desktop: lg: (full layout, wider containers)

## Animations
- Theme transitions: transition-colors duration-300
- Button hovers: transition-transform duration-200
- Card hovers: subtle shadow increase
- NO complex scroll animations or page transitions

## Specific UI Requirements

**Gradient Headings**: All major section titles use purple-to-pink gradient with bg-clip-text
**Breadcrumbs**: "Home > Learning Path > ... > Content" - text-sm with chevrons
**Rounded Corners**: Consistent use of rounded-xl for cards, rounded-lg for inputs/buttons
**Module Badges**: Circular numbered indicators with gradient backgrounds (1, 2, 3, etc.)
**Shadow Treatment**: shadow-md for cards, shadow-lg for elevated elements
**Avatar**: Circular profile image in navbar, size w-10 h-10

## Images
No hero images required. This is a functional educational interface focused on content and visualizations. Graph containers act as primary visual elements.

## Creative Enhancement (Choose One)
- Smooth card entrance animations on scroll
- Enhanced button hover with glow effect
- Subtle particle effect on gradient headings
- Micro-interaction: Slider thumb pulse on interaction
- Gradient border treatment on active cards