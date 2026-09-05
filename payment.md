I already have an existing website built with HTML, CSS, JavaScript and Bootstrap, and the website is hosted on GitHub Pages.

I want to turn this existing website into a professional website-template selling store.

IMPORTANT

 Do NOT rebuild my website from scratch.
 Inspect my existing files and preserve the current design, layout, branding, typography, colors, animations and components wherever possible.
 Add the required e-commercepayment functionality to the existing website.
 Do not replace Bootstrap with another framework.
 Continue using HTML + CSS + JavaScript + the current Bootstrap version.
 Keep the website fully responsive.

## BUSINESS MODEL

I sell downloadable website templates.

Each template should have

 Template name
 Preview image
 Description
 Features
 Technologies used
 Responsivemobile information
 Number of pages
 What's included
 Live Demo button
 Price
 Buy Now button

Example product

Magnolia Boutique Studio

Price
₹999

Technology
HTML5 + CSS3 + JavaScript + Bootstrap

Includes

 Complete website source code
 Responsive design
 Bootstrap components
 CSS
 JavaScript
 Imagesplaceholders
 Documentation

Buttons

Live Demo
Buy Now — ₹999

---

# PAYMENT INTEGRATION

I want to use a payment provider such as Razorpay.

Design the integration so that I can use a Razorpay Payment Link or Razorpay Checkout.

IMPORTANT SECURITY REQUIREMENTS

Never expose a Razorpay secret key inside

 HTML
 CSS
 client-side JavaScript
 GitHub repository

Never write code such as

```javascript
const SECRET_KEY = xxxxx;
```

The frontend may contain only information that is explicitly safe to expose.

If using Razorpay Payment Links, make the Buy Now button redirect the customer to the appropriate hosted Razorpay payment page.

Make the payment URL configurable in one place, for example

```javascript
const products = {
    magnolia {
        name Magnolia Boutique Studio,
        price 999,
        paymentUrl YOUR_RAZORPAY_PAYMENT_LINK
    }
};
```

Do NOT invent a real payment URL.

Use a placeholder such as

`YOUR_RAZORPAY_PAYMENT_LINK`

and clearly explain where I need to replace it.

---

# PRODUCT STORE

Add a Templates  Shop section if my existing website does not already have one.

Create reusable product cards.

Each card should contain

 Product image
 Product category
 Product name
 Short description
 Technology badges
 Price
 Live Demo
 Buy Now

Example

```text
MAGNOLIA COLLECTION

Magnolia Boutique Studio

Elegant, artistic and premium boutique studio
website template.

HTML
CSS
JS
BOOTSTRAP

₹999

[ Live Demo ] [ Buy Now ]
```

Make the cards visually premium and consistent with my existing website.

---

# PRODUCT DETAILS

Create a reusable product-details structure.

Example

## Magnolia Boutique Studio

Elegant, artistic, premium boutique studio website template.

### Features

 Fully responsive
 Bootstrap based
 Modern HTML5 structure
 Custom CSS design system
 Vanilla JavaScript
 Mobile navigation
 Smooth animations
 Contact form UI
 SEO-ready structure
 Accessibility-friendly structure
 Easy to customize

### Pages Included

 Home
 About
 Services
 Work
 Contact

### Technology

HTML5
CSS3
JavaScript
Bootstrap

### Price

₹999

[ BUY NOW ]

---

# PAYMENT SUCCESS

Do not falsely claim that payment has succeeded using only client-side JavaScript.

If using a simple hosted Payment Link setup, create a configurable successthank-you page such as

`success.html`

It should say

Thank You For Your Purchase

Your payment has been received.

Your template download instructions will be provided according to the store's configured delivery method.

Include

Back to Store

Do not automatically provide a public downloadable ZIP URL unless the download is intentionally public.

---

# DIGITAL PRODUCT DELIVERY

The website sells downloadable ZIP files.

Do NOT place paid ZIP files inside a publicly accessible GitHub repository.

Explain this clearly in the implementation.

Use this architecture

```text
GitHub Pages
      ↓
Template Store
      ↓
Buy Now
      ↓
Razorpay Hosted Checkout
      ↓
Successful Payment
      ↓
Secure Delivery System
      ↓
Template ZIP
```

For the initial version, support Razorpay Payment Links.

Then clearly structure the code so secure automated delivery can be added later using a backendserverless function and payment webhook verification.

---

# FUTURE SECURE DELIVERY

Prepare the project for future integration with

 Razorpay webhooks
 Payment verification
 Order IDs
 Customer email
 Secure download URLs
 Expiring download links
 Download limits

Do NOT pretend that GitHub Pages alone can securely verify payments or protect private downloadable files.

Clearly separate

### Current simple version

GitHub Pages + Payment Link

from

### Production version

Frontend + payment provider + serverlessbackend verification + private file storage.

---

# ORDER INFORMATION

Design the product system so that it can later support

 Product ID
 Product name
 Price
 Customer email
 Payment ID
 Order ID
 Purchase date
 Download status

Do not require a database for the initial Payment Link version.

Use static product data in JavaScript for now.

---

# PAYMENT BUTTON UX

When the user clicks Buy Now

1. Show a short loading state.
2. Prevent accidental double-clicking.
3. Redirect to the configured payment URL.
4. Do not collect cardUPI information directly on my website.
5. Let the payment provider handle sensitive payment information.

Button example

```text
[ Buy Now — ₹999 ]
```

On hover

 subtle animation
 elegant transition
 no excessive effects

---

# FREE  PAID SERVICES

Use free technologies wherever possible.

The project should use

 GitHub Pages for hosting
 Bootstrap
 HTML
 CSS
 JavaScript
 Free fonts where appropriate
 Free icons
 Free image resources where appropriate

Do not add paid libraries.

Clearly explain that although the website itself can be hosted using free services, payment providers generally charge transactionprocessing fees when customers make successful payments.

Do not claim that payment processing is completely free.

---

# SEO

Keep the website SEO-ready.

For every product

 Unique title
 Meta description
 Open Graph metadata
 Proper H1H2 structure
 Product descriptions
 Image alt text
 Canonical URL placeholder
 JSON-LD Product schema where appropriate

Example Product schema should use placeholders for information I haven't provided.

Do not invent

 Business address
 Phone number
 Registration details
 Reviews
 Ratings
 Prices different from the actual product
 Fake customer testimonials

---

# RESPONSIVE DESIGN

The entire store must work correctly on

320px
375px
414px
768px
1024px
1440px+

Make sure

 Product cards stack properly
 Buy buttons remain accessible
 Navigation works on mobile
 No horizontal scrolling
 Images don't overflow
 Typography scales correctly
 Payment buttons are easy to tap
 Product details work on mobile

---

# ACCESSIBILITY

Maintain WCAG-friendly implementation.

Use

 Semantic HTML
 Proper labels
 Keyboard navigation
 Visible focus states
 Accessible buttons
 Accessible links
 Alt text
 Proper contrast
 Reduced motion support

Do not use a `div` as a button when a `button` or `a` is appropriate.

---

# FILE STRUCTURE

Keep the existing structure if possible.

If necessary, organize it like

```text

├── index.html
├── templates.html
├── product.html
├── success.html
├── contact.html
│
├── css
│   └── style.css
│
├── js
│   ├── main.js
│   └── products.js
│
├── assets
│   ├── images
│   └── icons
│
└── robots.txt
```

Do not unnecessarily create a backend for the first version.

---

# IMPORTANT GITHUB REQUIREMENT

The website will be hosted using GitHub Pages.

Make sure everything that needs to work on GitHub Pages is compatible with static hosting.

Do not use

 PHP
 Node server
 local server dependencies
 server-side secrets
 database connections directly from frontend

For anything requiring secret credentials, clearly identify it as a future backendserverless function requirement.

---

# CONFIGURATION

Create one simple configuration section for products.

Example

```javascript
const products = [
    {
        id magnolia-boutique,
        name Magnolia Boutique Studio,
        price 999,
        currency INR,
        category Website Template,
        technologies [HTML5, CSS3, JavaScript, Bootstrap],
        demoUrl YOUR_LIVE_DEMO_URL,
        paymentUrl YOUR_RAZORPAY_PAYMENT_LINK,
        description Elegant, artistic and premium boutique studio website template.
    }
];
```

Make it easy for me to add additional templates later.

For example

```javascript
{
    id creative-agency,
    name Creative Agency,
    price 1499,
    currency INR,
    ...
}
```

---

# DESIGN

The store should look premium rather than like a generic marketplace.

Use the existing Magnolia Boutique Studio visual identity

 Elegant
 Artistic
 Premium
 Editorial
 Minimal
 Sophisticated
 Botanical-inspired
 High-end typography
 Generous whitespace

The Buy Nowpayment UI should feel integrated into the design rather than looking like an unrelated plugin.

---

# FINAL OUTPUT

After modifying the website, provide

1. All changed files.
2. Exact code for each changed file.
3. Instructions for adding a Razorpay Payment Link.
4. Instructions for connecting the Buy Now button.
5. Instructions for deploying to GitHub Pages.
6. Explain which parts are safe for a static GitHub website.
7. Explain which parts require a backendserverless function for secure automated delivery.
8. Explain how to protect paid template ZIP files.
9. Explain how to add additional templates.
10. Explain how to test the payment flow safely before launching.

Do not invent API keys, payment IDs, payment URLs, customer data, or business information.

The final website must remain fully functional as a static GitHub Pages website while using hosted payment links for the initial payment implementation.
