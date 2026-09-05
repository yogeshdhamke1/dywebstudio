Create a **premium, elegant, artistic, fully responsive 5-page website** for a boutique creative studio named **“Magnolia Boutique Studio.”**

### 1. Overall Creative Direction

Brand personality:

* Elegant
* Artistic
* Premium
* Sophisticated
* Feminine but not overly decorative
* Editorial / luxury boutique aesthetic
* Minimal, spacious, refined
* High-end photography and typography
* Subtle animations and micro-interactions

The website should feel like a **luxury boutique studio portfolio**, not a generic business template.

Use a sophisticated visual system inspired by:

* Warm ivory / cream backgrounds
* Soft beige and champagne tones
* Deep charcoal typography
* Muted botanical green accents
* Subtle dusty-rose/mauve accents where appropriate
* Thin borders
* Large editorial typography
* Generous whitespace
* Elegant image compositions
* Soft hover effects

### 2. Technology Requirements

Build the website using:

* **HTML5**
* **CSS3**
* **Vanilla JavaScript**
* **Latest stable Bootstrap 5.x**
* Bootstrap Icons or another free icon library
* Google Fonts or another free font service
* No paid libraries or premium templates
* Use free image resources/placeholders where photography is required
* Do not use React, Vue, Angular, Tailwind, or other frameworks
* Keep the implementation lightweight and production-ready

Use Bootstrap's grid, containers, utilities, navbar, buttons, cards, forms, accordion, modal, and responsive utilities wherever appropriate, while adding a **custom CSS design system** to achieve the luxury aesthetic.

### 3. Website Structure — Maximum 5 Pages

Create these pages:

#### Page 1 — Home

Hero section:

* Brand name: **Magnolia Boutique Studio**
* Elegant headline such as:
  **“Where Beautiful Ideas Bloom.”**
* Supporting copy describing the studio as a refined creative boutique focused on thoughtful design, visual storytelling, and memorable brand experiences.
* Primary CTA: **Explore Our Work**
* Secondary CTA: **Start a Conversation**
* Large artistic hero image
* Subtle decorative botanical/magnolia element
* Smooth entrance animation

Include:

* Introduction / studio philosophy
* Selected services
* Featured projects
* Why Magnolia
* Short process section
* Testimonial
* Instagram/social-inspired visual gallery using free images
* Final CTA
* Elegant footer

#### Page 2 — About

Create an editorial-style About page.

Content sections:

* Studio introduction
* Founder / creative director section
* Brand philosophy
* What makes Magnolia different
* Values
* Creative process
* Statistics or milestones
* Elegant portrait/image composition
* CTA to services or contact

Use a sophisticated split-layout design with asymmetrical editorial elements.

#### Page 3 — Services

Present services as premium offerings.

Suggested services:

* Brand Identity
* Art Direction
* Web Design
* Creative Strategy
* Photography Direction
* Social Media Visuals
* Custom Creative Projects

Each service should include:

* Short description
* Small icon or visual mark
* Hover animation
* Optional “Learn More” interaction

Add a process section:

1. Discover
2. Define
3. Design
4. Refine
5. Launch

Add a CTA:
**“Let’s create something beautifully intentional.”**

#### Page 4 — Portfolio / Work

Create a visually impressive portfolio gallery.

Include approximately 6–9 fictional/sample projects with elegant names such as:

* The Bloom Edit
* Maison Élise
* Olive & Form
* Atelier No. 7
* Botanical Stories
* The Ivory Collection

Each project should have:

* Large image
* Category
* Project title
* Short description
* Hover overlay
* View Project interaction

Use a responsive masonry/editorial-style layout where practical.

Clicking a project can open a Bootstrap modal with additional project details rather than requiring additional pages.

#### Page 5 — Contact

Create a luxurious contact page.

Include:

* Headline: **“Let’s Create Something Beautiful.”**
* Short invitation to get in touch
* Contact form:

  * Name
  * Email
  * Project Type
  * Budget Range
  * Message
* Elegant submit button
* Contact email placeholder
* Social links
* Studio location placeholder
* Optional availability message

The form should have front-end validation using JavaScript and accessible error messages.

### 4. Design System

Create reusable CSS variables such as:

* `--color-ivory`
* `--color-cream`
* `--color-charcoal`
* `--color-sage`
* `--color-mauve`
* `--color-border`
* `--font-display`
* `--font-body`
* spacing variables
* border-radius variables
* transition variables

Typography:

* Use an elegant serif/display font for headings.
* Use a clean modern sans-serif for body text.
* Establish a clear type scale for:

  * Hero headings
  * H1
  * H2
  * H3
  * body
  * captions
  * buttons

Buttons should be refined and minimal, with subtle hover animations.

### 5. Header / Navigation

Create a responsive Bootstrap navbar.

Desktop:

* Magnolia Boutique Studio logo/name on the left
* Home
* About
* Services
* Work
* Contact
* CTA button

Mobile:

* Bootstrap mobile navigation
* Clean hamburger menu
* Proper touch target sizes
* No horizontal overflow

Header should optionally become sticky while scrolling and gain a subtle background/shadow after scrolling.

### 6. Animations

Use tasteful animations only.

Include:

* Fade-up section reveals
* Image scale on hover
* Button hover transitions
* Navigation transitions
* Portfolio image hover
* Subtle decorative movement
* Smooth scrolling

Respect:

`prefers-reduced-motion: reduce`

When reduced motion is enabled, disable or significantly reduce non-essential animations.

Do not make the website flashy or overly animated. The feeling should remain **luxurious and calm**.

### 7. Responsive Design

The website must be fully responsive.

Test layouts for:

* 320px mobile
* 375px mobile
* 414px mobile
* 768px tablet
* 1024px tablet/small desktop
* 1440px desktop
* Large desktop screens

Requirements:

* No horizontal scrolling
* Images scale correctly
* Typography remains readable
* Navigation works on mobile
* Cards stack appropriately
* Portfolio becomes a single/two-column layout on smaller screens
* Buttons remain accessible
* Forms work properly on mobile
* Maintain visual hierarchy across all breakpoints

### 8. Accessibility

Target **WCAG 2.2 AA** where practical.

Implement:

* Semantic HTML5
* Proper heading hierarchy
* `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`
* Accessible navigation
* ARIA labels only when actually needed
* Visible keyboard focus states
* Keyboard-accessible interactive elements
* Sufficient color contrast
* Descriptive alt text for meaningful images
* Empty alt attributes for decorative images
* Accessible form labels
* Accessible form validation
* Skip-to-content link
* Correct button/link semantics
* No interaction that depends only on hover
* Respect reduced-motion preferences

### 9. SEO Structure

Make every page SEO-ready.

Include:

* Unique `<title>`
* Unique meta description
* Canonical URL placeholder
* Open Graph metadata
* Twitter/X card metadata
* Semantic headings
* Descriptive image alt text
* Clean internal linking
* SEO-friendly URLs/file names
* `robots.txt`
* `sitemap.xml`

Use appropriate structured data/schema markup.

Implement **JSON-LD** for:

* Organization / LocalBusiness where appropriate
* WebSite
* WebPage
* BreadcrumbList where appropriate

Use placeholders for business information that has not been provided rather than inventing real contact details.

### 10. Performance

Optimize for speed.

Requirements:

* Lazy-load below-the-fold images
* Use responsive image sizing where possible
* Avoid unnecessarily large assets
* Minimize JavaScript
* Avoid unnecessary dependencies
* Use efficient CSS
* Use `defer` for non-critical JavaScript
* Prevent layout shift where possible
* Set image dimensions/aspect ratios
* Avoid autoplay video
* Keep animations GPU-friendly
* Avoid excessive DOM elements

Aim for excellent Lighthouse scores, especially:

* Performance
* Accessibility
* Best Practices
* SEO

### 11. JavaScript Functionality

Use clean vanilla JavaScript for:

* Sticky header state
* Mobile navigation behavior where needed
* Scroll reveal animations
* Portfolio modal
* Contact form validation
* Current navigation state
* Back-to-top button
* Optional loading state
* Optional simple image gallery interaction

Do not create unnecessary JavaScript functionality.

### 12. Free Resources

Use only free resources.

For images, use suitable free-stock sources such as Unsplash/Pexels or clearly marked local placeholder images.

Choose imagery matching the brand:

* Magnolia flowers
* Botanical details
* Editorial interiors
* Fashion/editorial compositions
* Architecture
* Luxury stationery
* Neutral lifestyle photography
* Creative studio scenes

Avoid generic corporate stock photography.

If external images are used, structure the code so they can easily be replaced with local assets later.

### 13. File Structure

Create a clean structure such as:

```text
magnolia-boutique-studio/
│
├── index.html
├── about.html
├── services.html
├── work.html
├── contact.html
│
├── css/
│   └── style.css
│
├── js/
│   └── main.js
│
├── assets/
│   ├── images/
│   └── icons/
│
├── robots.txt
└── sitemap.xml
```

### 14. Content Tone

Write polished website copy specifically for **Magnolia Boutique Studio**.

Tone:

* Warm
* Artistic
* Confident
* Sophisticated
* Concise
* Emotionally engaging
* Premium without sounding pretentious

Avoid generic filler such as “We are a leading company providing innovative solutions.”

The copy should feel like a real boutique creative studio.

### 15. Final Quality Requirements

Before finishing:

* Check every navigation link.
* Check every CTA.
* Check mobile navigation.
* Check all forms.
* Check portfolio modal behavior.
* Check keyboard navigation.
* Check focus states.
* Check image loading.
* Check responsive breakpoints.
* Check for horizontal overflow.
* Check heading hierarchy.
* Check metadata.
* Check JSON-LD validity.
* Check accessibility issues.
* Check console for JavaScript errors.
* Check that no paid dependency is required.
* Ensure all pages share the same design system.
* Ensure the website looks polished even before replacing placeholder imagery.

The final result should look like a **premium award-style boutique studio website**, while remaining practical, fast, accessible, SEO-friendly, maintainable, and completely responsive.

**Website name:** Magnolia Boutique Studio

**Core visual direction:** Elegant + Artistic + Premium + Editorial + Botanical + Minimal Luxury
