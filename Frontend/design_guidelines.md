# AI Legal Advisor - Design Guidelines

## Design Approach

**Primary Direction:** Professional Legal-Tech Interface inspired by **Linear** (clean typography, spacious layouts) + **Notion** (organized content hierarchy) + **Government.in portals** (trustworthy, accessible design).

**Design Principles:**
- Authority & Trust: Professional appearance befitting legal/constitutional content
- Clarity: Clear information hierarchy, readable typography
- Efficiency: Quick access to chat, minimal friction in authentication
- Indian Context: Incorporate subtle nods to Indian legal aesthetics (Ashoka Chakra colors: navy blue, saffron accents)

## Typography

**Font Stack (via Google Fonts CDN):**
- Primary: **Inter** (headings, UI elements) - Weights: 400, 500, 600, 700
- Secondary: **Merriweather** (body text, legal content) - Weights: 400, 700

**Type Scale:**
- Hero Headlines: text-5xl to text-6xl (Inter Bold)
- Section Headings: text-3xl to text-4xl (Inter SemiBold)
- Subheadings: text-xl to text-2xl (Inter Medium)
- Body Text: text-base (Merriweather Regular)
- Small Text: text-sm (Inter Regular)

## Layout System

**Spacing Primitives:** Use Tailwind units of **4, 6, 8, 12, 16, 24** consistently.
- Section Padding: py-16 md:py-24
- Component Spacing: gap-8 or gap-12
- Container: max-w-7xl mx-auto px-6

**Grid Strategy:**
- Home Features: 3-column grid on desktop (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- FAQ: Single column, accordion-style
- About Project Team: 2-column grid for students (grid-cols-1 md:grid-cols-2)

## Component Library

**Navigation:**
- Fixed top nav with logo (GECA), menu items, Login/Logout button
- Sticky on scroll with subtle shadow
- Mobile: Hamburger menu

**Buttons:**
- Primary: Solid background with hover lift effect (transform hover:-translate-y-0.5)
- Secondary: Outline style
- Sizes: px-6 py-3 for primary actions, px-4 py-2 for secondary

**Cards:**
- Features/FAQ: Bordered cards with subtle hover shadow (hover:shadow-lg transition-shadow)
- Padding: p-6 to p-8
- Rounded corners: rounded-lg

**Forms (Login/Chat):**
- Input fields: Full-width, generous padding (p-3), clear labels above
- Error states: Red border + error message below field
- Password validation: Live feedback with checkmarks

**Chat Interface:**
- Message bubbles: User (right-aligned, distinct background), AI (left-aligned)
- Input box: Fixed at bottom with send button
- Scrollable message area with smooth auto-scroll

**Footer:**
- 3-column layout: Links, Legal (Terms, Privacy), Contact
- Background distinct from body
- Links: "Terms & Conditions" (modal popup), "How We Secure Your Data" (modal popup)

## Images

**Hero Section (Home Page):**
- Large hero image showing Indian Supreme Court/legal symbols (constitution, scales of justice)
- Gradient overlay for text readability
- Height: min-h-[500px] md:min-h-[600px]
- Buttons on hero: Use backdrop-blur-sm bg-white/20 for glass effect

**About Project Page:**
- GECA Logo: Sourced from https://geca.ac.in/ - place prominently at top
- Mentor Photo: Prof. Rahul Mannade - headshot in circular frame (rounded-full w-32 h-32)
- Student Photos: 4 students in 2x2 grid - headshots in rounded-lg frames with names and roll numbers below

**About Constitution Page:**
- Constitutional symbols/imagery as header background
- Download button: Prominent, links to https://cdnbbsr.s3waas.gov.in/s380537a945c7aaa788ccfcdf1b99b5d8f/uploads/2024/11/202411291130199951.pdf

**Icons:**
- Use **Heroicons** (outline style) via CDN for consistency
- Feature cards: Legal-themed icons (scale, book, shield, chat)

## Page-Specific Guidelines

**Home Page (Marketing):**
- Hero with large image + headline "AI-Powered Legal Guidance" + CTA "Start Chat"
- Features section: 3 cards highlighting key capabilities
- How It Works: 3-step process with numbered icons
- FAQ: 6-8 common questions in expandable accordions
- About AI Legal Advisor: Brief paragraph with mission statement

**Login/Signup:**
- Centered card layout (max-w-md)
- GECA logo at top
- Toggle between Login/Signup forms
- Validation: Real-time feedback for password requirements (8+ chars, 1 uppercase, 1 lowercase, 1 number, 1 symbol)

**Chat Page:**
- Full-height layout (h-screen minus nav)
- Left sidebar: Conversation history (optional)
- Main area: Message thread + input box
- Clear visual distinction between user and AI messages
- Loading state: Animated dots while AI responds

**About Constitution:**
- Header with constitutional imagery
- List of constitutional bodies in styled cards
- Prominent "Download Constitution PDF" button with download icon

**About Us:**
- Vision & Mission in side-by-side layout
- Use blockquote-style formatting for impact

**About Project:**
- GECA branding prominent
- Mentor section: Photo + name + title
- Student grid: 2x2 with photos, names, roll numbers

## Animations

**Minimal, Purposeful Only:**
- Button hover: Slight lift (transform hover:-translate-y-0.5)
- Card hover: Shadow increase (hover:shadow-lg)
- Page transitions: None - instant for performance
- Chat messages: Fade-in only (animate-fade-in)