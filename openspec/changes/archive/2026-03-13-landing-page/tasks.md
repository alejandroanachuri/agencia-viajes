# Tasks: Landing Page - Agencia de Viajes

## Phase 1: Project Setup (Infrastructure)

- [x] 1.1 Initialize Astro project with `npm create astro@latest` in `C:\lapacho\openCode\ai-projects\projects\agencia-viajes`
- [x] 1.2 Install TailwindCSS integration with `npx astro add tailwind`
- [x] 1.3 Configure `tsconfig.json` for TypeScript (Astro default settings)
- [x] 1.4 Verify project structure: `src/pages`, `src/components`, `src/layouts`, `src/data` folders created
- [x] 1.5 Run `npm run dev` to verify empty shell project works
- [x] 1.6 Test: Empty page loads at http://localhost:4321 without errors

## Phase 2: Layout & Global Styles

- [x] 2.1 Create `src/layouts/Layout.astro` with base HTML structure and `<head>` with meta tags
- [x] 2.2 Add SEO meta tags: title, meta description, viewport
- [x] 2.3 Add Open Graph meta tags: og:title, og:description, og:image, og:url, og:type
- [x] 2.4 Add Twitter Card meta tags
- [x] 2.5 Add Google Fonts (Inter) with preconnect for performance
- [x] 2.6 Add favicon link in `<head>`
- [x] 2.7 Create `src/styles/global.css` with Tailwind directives (`@tailwind base`, `@tailwind components`, `@tailwind utilities`)
- [x] 2.8 Add smooth scroll behavior in global CSS (`html { scroll-behavior: smooth; }`)
- [x] 2.9 Create placeholder logo SVG in `public/images/logo.svg`
- [x] 2.10 Create placeholder favicon in `public/images/favicon.svg`
- [x] 2.11 Test: Verify Layout renders with correct meta tags in page source

## Phase 3: Data Layer

- [x] 3.1 Create `src/data/destinations.ts` with Destination interface and 5 destinations (París, Roma, Bali, Patagonia, Japón)
- [x] 3.2 Each destination must include: id, name, description, price, currency, imageUrl, imageAlt
- [x] 3.3 Create `src/data/testimonials.ts` with Testimonial interface and 3 testimonials
- [x] 3.4 Each testimonial must include: id, name, comment, destination, photoUrl (optional)
- [x] 3.5 Create `src/data/benefits.ts` with Benefit interface and 4 benefits (personalized attention, best prices, local guides, 24/7 support)
- [x] 3.6 Each benefit must include: id, icon (heroicon name), title, description
- [x] 3.7 Test: Verify all data files export correctly and TypeScript types work

## Phase 4: Components - Navbar

- [x] 4.1 Create `src/components/Navbar.astro` component
- [x] 4.2 Add logo with link to home (`/` href)
- [x] 4.3 Add navigation links: Inicio (#inicio), Destinos (#destinos), Testimonios (#testimonios), Contacto (#contacto)
- [x] 4.4 Implement sticky behavior with CSS `position: sticky` or `position: fixed`
- [x] 4.5 Add background transition on scroll using IntersectionObserver (subtle background/shadow when scrolled)
- [x] 4.6 Implement hamburger menu icon for mobile (< 768px viewport)
- [x] 4.7 Implement mobile dropdown menu with navigation links
- [x] 4.8 Add client-side JS for hamburger menu toggle (`client:load` directive)
- [x] 4.9 Add smooth scroll behavior for nav links
- [x] 4.10 Test: Navbar sticks on scroll (desktop), hamburger menu opens/closes (mobile)

## Phase 5: Components - Hero Section

- [x] 5.1 Create `src/components/Hero.astro` component
- [x] 5.2 Add full-viewport or large height background image (travel-themed from Unsplash)
- [x] 5.3 Add overlay to ensure text readability
- [x] 5.4 Add main title: "Descubre el mundo con nosotros" (h1)
- [x] 5.5 Add inspirational subtitle text below title
- [x] 5.6 Add CTA button: "Explorar destinos" with link to #destinos
- [x] 5.7 Ensure responsive text sizing (smaller on mobile)
- [x] 5.8 Test: Hero section displays with all elements, button scrolls to Destinations

## Phase 6: Components - Destinations Section

- [x] 6.1 Create `src/components/Destinations.astro` component
- [x] 6.2 Add section heading "Destinos Populares" or similar
- [x] 6.3 Import destinations data from `src/data/destinations.ts`
- [x] 6.4 Create responsive grid layout: 1 column (mobile), 2 columns (tablet), 3 columns (desktop)
- [x] 6.5 Create destination cards with: image, name, description, price, "Ver más" button
- [x] 6.6 Format prices with currency (EUR/USD as specified in data)
- [x] 6.7 Add "Ver más" button functionality (scroll to contact or placeholder alert)
- [x] 6.8 Test: All 5 destinations display correctly in responsive grid

## Phase 7: Components - Benefits Section

- [x] 7.1 Create `src/components/Benefits.astro` component
- [x] 7.2 Add section heading "¿Por Qué Elegirnos?" or similar
- [x] 7.3 Import benefits data from `src/data/benefits.ts`
- [x] 7.4 Create responsive grid layout: 1 column (mobile), 2 columns (tablet), 4 columns (desktop)
- [x] 7.5 Add SVG icons for each benefit (use @heroicons/react or inline SVGs)
- [x] 7.6 Display title and description for each benefit
- [x] 7.7 Style for visual distinction (cards with subtle background or border)
- [x] 7.8 Test: All 4 benefits display with icons, titles, descriptions

## Phase 8: Components - Testimonials Section

- [x] 8.1 Create `src/components/Testimonials.astro` component
- [x] 8.2 Add section heading "Lo Que Dicen Nuestros Clientes" or similar
- [x] 8.3 Import testimonials data from `src/data/testimonials.ts`
- [x] 8.4 Create responsive grid: 1 column (mobile), 3 columns (desktop)
- [x] 8.5 Display testimonial cards with: name, photo (or placeholder), comment, destination
- [x] 8.6 Add visual styling (quotes, cards, or distinctive design)
- [x] 8.7 Handle optional photos gracefully (placeholder or initials if missing)
- [x] 8.8 Test: All 3 testimonials display with photos, names, comments, destinations

## Phase 9: Components - CTA Section

- [x] 9.1 Create `src/components/CTA.astro` component
- [x] 9.2 Add prominent heading: "Tu próxima aventura comienza hoy"
- [x] 9.3 Add descriptive text encouraging action
- [x] 9.4 Add button: "Solicitar asesoramiento" with link to #contacto
- [x] 9.5 Apply distinctive background color or visual treatment to stand out
- [x] 9.6 Center text and button for visual balance
- [x] 9.7 Test: CTA section is visually prominent, button scrolls to Contact Form

## Phase 10: Components - Contact Form Section

- [x] 10.1 Create `src/components/ContactForm.astro` component
- [x] 10.2 Add section heading "Contáctanos" or similar
- [x] 10.3 Create form with 4 fields: name, email, destination of interest, message
- [x] 10.4 Add HTML5 validation: `required` attribute, `type="email"` for email
- [x] 10.5 Create destination dropdown with options from destinations data
- [x] 10.6 Add client-side JavaScript for enhanced validation (`client:visible` directive)
- [x] 10.7 Display error messages for invalid or empty required fields
- [x] 10.8 Implement form submission handler (prevent default, validate, show success)
- [x] 10.9 Display success message "Mensaje enviado con éxito" after valid submission
- [x] 10.10 Add form labels and proper accessibility attributes
- [x] 10.11 Test: Form validates required fields, validates email format, shows success message on valid submit

## Phase 11: Components - Footer Section

- [x] 11.1 Create `src/components/Footer.astro` component
- [x] 11.2 Add agency logo
- [x] 11.3 Add quick links section with navigation links
- [x] 11.4 Add social network links: Instagram, Facebook (use icons, open in new tab)
- [x] 11.5 Add contact information: email (mailto: link), phone (tel: link)
- [x] 11.6 Style footer with appropriate background color
- [x] 11.7 Test: All footer elements display correctly, links are functional

## Phase 12: Page Assembly

- [x] 12.1 Create `src/pages/index.astro` main landing page
- [x] 12.2 Import and render Layout component at top
- [x] 12.3 Import all 8 section components
- [x] 12.4 Render sections in order: Navbar, Hero, Destinations, Benefits, Testimonials, CTA, ContactForm, Footer
- [x] 12.5 Add section IDs for navigation: id="inicio", id="destinos", id="testimonios", id="contacto"
- [x] 12.6 Test: All 8 sections render correctly on the page

## Phase 13: SEO & Performance Optimization

- [x] 13.1 Verify all meta tags present in page source (title, description, og:*, twitter:*)
- [x] 13.2 Add semantic HTML structure: `<header>`, `<main>`, `<section>`, proper heading hierarchy (h1, h2)
- [x] 13.3 Add alt text to all images (verify imageAlt fields in data)
- [x] 13.4 Optimize images using Astro Image component where possible
- [x] 13.5 Add `loading="lazy"` to below-fold images
- [x] 13.6 Add `font-display: swap` for Google Fonts
- [x] 13.7 Test: Run Lighthouse audit - target >90 Performance, >90 SEO

## Phase 14: Responsive Testing

- [x] 14.1 Test at mobile viewport (375px) - all sections display correctly
- [x] 14.2 Test at tablet viewport (768px) - all sections display correctly
- [x] 14.3 Test at desktop viewport (1440px) - all sections display correctly
- [x] 14.4 Test navbar hamburger menu at mobile viewport
- [x] 14.5 Test navbar desktop layout at desktop viewport
- [x] 14.6 Test grid layouts: destinations (1/2/3 cols), benefits (1/2/4 cols), testimonials (1/3 cols)
- [x] 14.7 Test: All responsive breakpoints work without layout breaks

## Phase 15: Build & Final Testing

- [x] 15.1 Run `npm run build` to generate production build
- [x] 15.2 Verify no build errors or warnings
- [x] 15.3 Test production build locally with `npm run preview`
- [x] 15.4 Verify all acceptance criteria from spec are met:
  - [x] Logo displayed, 4 navigation links present, sticky on scroll, hamburger menu on mobile
  - [x] Hero: background image, title "Descubre el mundo con nosotros", subtitle, button "Explorar destinos"
  - [x] Destinations: 5 destinations with image, name, description, price, "Ver más"
  - [x] Benefits: 4 benefits with icons, titles, descriptions
  - [x] Testimonials: 3 testimonials with name, photo, comment, destination
  - [x] CTA: Text "Tu próxima aventura comienza hoy", button "Solicitar asesoramiento"
  - [x] Contact Form: 4 fields with validation, success message
  - [x] Footer: Logo, quick links, Instagram, Facebook, email, phone
  - [x] Performance: Lighthouse > 90
  - [x] SEO: Meta tags, Open Graph
  - [x] Responsive: Works on mobile, tablet, desktop
- [x] 15.5 Test all navigation links and smooth scrolling
- [x] 15.6 Test form validation and success message
- [x] 15.7 Final check: No console errors, page loads under 2 seconds
