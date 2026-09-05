const products = [
  {
    id: "magnolia-boutique-studio",
    slug: "magnolia-boutique-studio",
    name: "Magnolia Boutique Studio",
    category: "Boutique Website Template",
    badge: "Magnolia Collection",
    image:
      "https://images.unsplash.com/photo-1526498460520-4c246339dccb?auto=format&fit=crop&w=1400&q=80",
    demoUrl: "portfolio/Magnolia-Boutique-Studio-Landing/index.html",
    paymentUrl: "YOUR_RAZORPAY_PAYMENT_LINK",
    description:
      "Elegant, artistic, and premium boutique studio website template built with a refined editorial aesthetic.",
    price: 999,
    currency: "INR",
    technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
    pages: ["Home", "About", "Services", "Work", "Contact"],
    features: [
      "Fully responsive",
      "Bootstrap-based layout",
      "Modern HTML5 structure",
      "Custom CSS design system",
      "Vanilla JavaScript interactions",
      "Mobile navigation",
      "Smooth animations",
      "Contact form UI",
      "SEO-ready structure",
      "Accessibility-friendly structure",
      "Easy to customize"
    ],
    included: [
      "Complete website source code",
      "Responsive design",
      "Bootstrap components",
      "CSS and JavaScript files",
      "Image placeholders",
      "Documentation"
    ]
  }
];

function formatPrice(price, currency = "INR") {
  return currency === "USD" ? `$${price}` : `₹${price}`;
}

function getProductById(productId) {
  return products.find((product) => product.id === productId) || products[0];
}

function getProductIdFromQuery() {
  const params = new URLSearchParams(window.location.search);
  return params.get("id") || products[0].id;
}

function buildTechBadges(technologies) {
  return technologies
    .map((tech) => `<span class="template-tech-badge">${tech}</span>`)
    .join("");
}

function attachBuyHandlers() {
  const buyButtons = document.querySelectorAll("[data-product-id]");

  buyButtons.forEach((button) => {
    button.addEventListener("click", function (event) {
      event.preventDefault();

      const productId = this.getAttribute("data-product-id");
      const product = getProductById(productId);
      const paymentUrl =
        this.getAttribute("data-payment-url") || product.paymentUrl;

      const originalText = this.textContent;

      this.disabled = true;
      this.textContent = "Preparing checkout...";

      if (
        !paymentUrl ||
        paymentUrl === "YOUR_RAZORPAY_PAYMENT_LINK"
      ) {
        setTimeout(() => {
          this.disabled = false;
          this.textContent = "Add Razorpay Link";

          alert(
            "Payment link not configured yet. Add your Razorpay Payment Link in assets/js/products.js."
          );
        }, 600);

        return;
      }

      setTimeout(() => {
        window.location.href = paymentUrl;
      }, 500);
    });
  });
}

function renderProductCards() {
  const grid = document.getElementById("productGrid");

  if (!grid) return;

  grid.innerHTML = products
    .map(
      (product) => `
        <article class="template-card reveal">
          <div class="template-card-image">
            <img
              src="${product.image}"
              alt="${product.name} template preview"
              loading="lazy"
            />
          </div>

          <div class="template-card-body">
            <span class="template-badge">${product.badge}</span>

            <h3>${product.name}</h3>

            <p class="template-description">
              ${product.description}
            </p>

            <div class="template-tech-list">
              ${buildTechBadges(product.technologies)}
            </div>

            <div class="template-footer">
              <div class="template-price">
                ${formatPrice(product.price, product.currency)}
              </div>

              <div class="template-actions">
                <a
                  class="btn btn-outline-light btn-sm rounded-pill px-3"
                  href="${product.demoUrl}"
                  target="_blank"
                  rel="noopener"
                >
                  Live Demo
                </a>

                <button
                  class="btn btn-primary btn-sm rounded-pill px-3"
                  type="button"
                  data-product-id="${product.id}"
                  data-payment-url="${product.paymentUrl}"
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </article>
      `
    )
    .join("");

  attachBuyHandlers();
}

function renderProductDetail() {
  const detailContainer = document.getElementById("productDetail");

  if (!detailContainer) return;

  const product = getProductById(getProductIdFromQuery());

  detailContainer.innerHTML = `
    <div class="row g-4 g-lg-5 align-items-start">

      <div class="col-lg-6">
        <div class="product-visual-card reveal">
          <img
            src="${product.image}"
            alt="${product.name} preview"
            loading="lazy"
          />
        </div>
      </div>

      <div class="col-lg-6">
        <div class="product-content reveal">

          <span class="template-badge">
            ${product.category}
          </span>

          <h1>${product.name}</h1>

          <p class="product-summary">
            ${product.description}
          </p>

          <div class="template-tech-list">
            ${buildTechBadges(product.technologies)}
          </div>

          <div class="product-price-row mt-4">
            <div class="product-price">
              ${formatPrice(product.price, product.currency)}
            </div>

            <div class="product-meta">
              ${product.pages.length} pages included
            </div>
          </div>

          <div class="product-action-row">

            <a
              class="btn btn-primary rounded-pill px-4"
              href="${product.demoUrl}"
              target="_blank"
              rel="noopener"
            >
              Live Demo
            </a>

            <button
              class="btn btn-outline-light rounded-pill px-4"
              type="button"
              data-product-id="${product.id}"
              data-payment-url="${product.paymentUrl}"
            >
              Buy Now — ${formatPrice(product.price, product.currency)}
            </button>

          </div>

          <p class="info-note">
            Payment is handled securely by Razorpay.
            No card details are collected on this static website.
          </p>

        </div>
      </div>
    </div>

    <div class="detail-sections reveal">

      <div class="detail-panel">
        <h2>Features</h2>
        <ul class="detail-list">
          ${product.features
            .map((feature) => `<li>${feature}</li>`)
            .join("")}
        </ul>
      </div>

      <div class="detail-panel">
        <h2>Pages Included</h2>
        <ul class="detail-list">
          ${product.pages
            .map((page) => `<li>${page}</li>`)
            .join("")}
        </ul>
      </div>

      <div class="detail-panel">
        <h2>What's Included</h2>
        <ul class="detail-list">
          ${product.included
            .map((item) => `<li>${item}</li>`)
            .join("")}
        </ul>
      </div>

    </div>
  `;

  attachBuyHandlers();
}

document.addEventListener("DOMContentLoaded", () => {
  renderProductCards();
  renderProductDetail();
});