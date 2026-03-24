/* ============================================================
   MERIDIAN REALTY — SHARED JS (global.js)
   ============================================================ */

// ── PROPERTY DATA ────────────────────────────────────────────
const PROPERTIES = [
  {
    id: 1,
    title: "Contemporary Hillside Villa",
    address: "1240 Skyline Drive",
    city: "Beverly Hills, CA",
    price: 2450000,
    priceDisplay: "$2,450,000",
    type: "sale",
    propType: "House",
    beds: 5, baths: 4, sqft: 4200,
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=700&q=80",
    featured: true,
    year: 2021,
    garage: 3,
    lot: "0.42 acres",
    description: "A stunning contemporary villa perched in the hills of Beverly Hills with panoramic city views, an infinity pool, and chef's kitchen. Floor-to-ceiling windows flood every room with natural light.",
    features: ["Infinity Pool","Smart Home System","Chef's Kitchen","3-Car Garage","Home Theater","Wine Cellar"],
    agent: "Sophia Merritt"
  },
  {
    id: 2,
    title: "Penthouse with Skyline Views",
    address: "432 Park Ave, PH 62",
    city: "Manhattan, NY",
    price: 8500,
    priceDisplay: "$8,500/mo",
    type: "rent",
    propType: "Apartment",
    beds: 3, baths: 2, sqft: 2100,
    img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=700&q=80",
    featured: true,
    year: 2018,
    garage: 1,
    lot: "N/A",
    description: "Luxurious penthouse with 270-degree Manhattan skyline views. Featuring a private rooftop terrace, concierge service, and floor-to-ceiling windows throughout.",
    features: ["Rooftop Terrace","Doorman","Concierge","Gym Access","Valet Parking","Pet Friendly"],
    agent: "Marcus Chen"
  },
  {
    id: 3,
    title: "Premium Downtown Office Tower",
    address: "200 S Wacker Dr, Fl 18",
    city: "Chicago, IL",
    price: 3800000,
    priceDisplay: "$3,800,000",
    type: "commercial",
    propType: "Office",
    beds: null, baths: 8, sqft: 12500,
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=700&q=80",
    featured: false,
    year: 2019,
    garage: 40,
    lot: "N/A",
    description: "Class A office space in the heart of Chicago's financial district. Modern open floor plan, private boardrooms, and stunning river views.",
    features: ["River Views","40 Parking Spots","Fiber Internet","24/7 Security","HVAC","Boardrooms"],
    agent: "Marcus Chen"
  },
  {
    id: 4,
    title: "Colonial Family Home",
    address: "84 Cypress Lane",
    city: "Austin, TX",
    price: 875000,
    priceDisplay: "$875,000",
    type: "sale",
    propType: "House",
    beds: 4, baths: 3, sqft: 3100,
    img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=700&q=80",
    featured: false,
    year: 2015,
    garage: 2,
    lot: "0.28 acres",
    description: "Charming Colonial in one of Austin's most sought-after neighborhoods. Open floor plan, renovated kitchen, large backyard with deck—perfect for entertaining.",
    features: ["Open Floor Plan","Renovated Kitchen","Backyard Deck","2-Car Garage","Top Schools","New Roof"],
    agent: "Amara Osei"
  },
  {
    id: 5,
    title: "Modern Beachfront Condo",
    address: "700 Ocean Drive, #4A",
    city: "Miami Beach, FL",
    price: 3200,
    priceDisplay: "$3,200/mo",
    type: "rent",
    propType: "Condo",
    beds: 1, baths: 1, sqft: 780,
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=700&q=80",
    featured: false,
    year: 2020,
    garage: 1,
    lot: "N/A",
    description: "Sleek beachfront condo steps from the ocean. Features a private balcony with sea views, modern finishes, and access to resort-style amenities.",
    features: ["Beachfront","Private Balcony","Pool","Gym","Spa","Valet"],
    agent: "Rafael Voss"
  },
  {
    id: 6,
    title: "Waterfront Estate",
    address: "88 Bellevue Ave",
    city: "Newport, RI",
    price: 5200000,
    priceDisplay: "$5,200,000",
    type: "sale",
    propType: "House",
    beds: 6, baths: 5, sqft: 6800,
    img: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=700&q=80",
    featured: true,
    year: 2008,
    garage: 4,
    lot: "1.2 acres",
    description: "A magnificent waterfront estate offering 1.2 acres of manicured grounds, private dock, heated pool, and a grand interior with every luxury appointment.",
    features: ["Private Dock","Heated Pool","1.2 Acres","4-Car Garage","Boat House","Guesthouse"],
    agent: "Sophia Merritt"
  },
  {
    id: 7,
    title: "Retail Corner Space",
    address: "520 Market Street",
    city: "San Francisco, CA",
    price: 12500,
    priceDisplay: "$12,500/mo",
    type: "commercial",
    propType: "Retail",
    beds: null, baths: 2, sqft: 3200,
    img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=700&q=80",
    featured: false,
    year: 2010,
    garage: 6,
    lot: "N/A",
    description: "High-visibility corner retail space on Market Street with 40+ ft of glass frontage, high foot traffic, and a dedicated stockroom.",
    features: ["Corner Unit","High Foot Traffic","Glass Frontage","Stockroom","ADA Compliant","Signage Rights"],
    agent: "Marcus Chen"
  },
  {
    id: 8,
    title: "Craftsman Bungalow",
    address: "312 Maple Avenue",
    city: "Portland, OR",
    price: 620000,
    priceDisplay: "$620,000",
    type: "sale",
    propType: "House",
    beds: 3, baths: 2, sqft: 1850,
    img: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=700&q=80",
    featured: false,
    year: 1928,
    garage: 1,
    lot: "0.14 acres",
    description: "Beautifully restored 1928 Craftsman bungalow with original built-ins, hardwood floors, and a landscaped garden. Walking distance to shops and transit.",
    features: ["Original Hardwood","Built-ins","Landscaped Garden","Updated Kitchen","Walk Score 94","Covered Porch"],
    agent: "Amara Osei"
  },
  {
    id: 9,
    title: "Industrial Loft",
    address: "88 Canal Street, #3",
    city: "New York, NY",
    price: 5800,
    priceDisplay: "$5,800/mo",
    type: "rent",
    propType: "Apartment",
    beds: 2, baths: 2, sqft: 1680,
    img: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=700&q=80",
    featured: false,
    year: 1920,
    garage: 0,
    lot: "N/A",
    description: "Authentic SoHo loft with 14-foot ceilings, original exposed brick, polished concrete floors, and massive factory windows. Truly one-of-a-kind.",
    features: ["14ft Ceilings","Exposed Brick","Concrete Floors","Loft Style","SoHo Location","Dishwasher"],
    agent: "Rafael Voss"
  }
];

// ── AGENTS DATA ──────────────────────────────────────────────
const AGENTS = [
  {
    id: 1,
    name: "Sophia Merritt",
    role: "Senior Luxury Specialist",
    bio: "With 14 years in high-end residential, Sophia has closed over $420M in luxury transactions across California and the Northeast.",
    initials: "SM",
    deals: 312,
    years: 14,
    volume: "$420M",
    phone: "+1 (212) 555-0181",
    email: "sophia@meridianrealty.com",
    markets: ["Beverly Hills","Malibu","Newport"]
  },
  {
    id: 2,
    name: "Marcus Chen",
    role: "Commercial Real Estate",
    bio: "Marcus specializes in commercial acquisitions and investment properties across major metro markets including NYC, Chicago, and SF.",
    initials: "MC",
    deals: 184,
    years: 11,
    volume: "$310M",
    phone: "+1 (212) 555-0182",
    email: "marcus@meridianrealty.com",
    markets: ["Chicago","San Francisco","Manhattan"]
  },
  {
    id: 3,
    name: "Amara Osei",
    role: "Residential & Relocation",
    bio: "Amara's empathetic approach helps families navigate relocation and find their forever home, particularly across state moves.",
    initials: "AO",
    deals: 241,
    years: 8,
    volume: "$180M",
    phone: "+1 (212) 555-0183",
    email: "amara@meridianrealty.com",
    markets: ["Austin","Portland","Nashville"]
  },
  {
    id: 4,
    name: "Rafael Voss",
    role: "Investment & Land",
    bio: "Rafael focuses on land acquisition and investment portfolios, with expertise in ROI analysis and emerging markets.",
    initials: "RV",
    deals: 198,
    years: 9,
    volume: "$255M",
    phone: "+1 (212) 555-0184",
    email: "rafael@meridianrealty.com",
    markets: ["Miami","New York","Boston"]
  }
];

// ── NAV INJECTION ────────────────────────────────────────────
function injectNav(activePage) {
  const pages = [
    { href: '../index.html',          label: 'Home'       },
    { href: 'properties.html',        label: 'Properties' },
    { href: 'agents.html',            label: 'Agents'     },
    { href: 'calculator.html',        label: 'Calculator' },
    { href: 'contact.html',           label: 'Contact'    },
  ];
  // adjust href if we're on index
  const isIndex = !window.location.pathname.includes('/pages/');
  const navHTML = `
  <nav class="nav" id="mainNav">
    <div class="nav-inner">
      <a href="${isIndex ? '#' : '../index.html'}" class="nav-logo">Meridian <span>Realty</span></a>
      <ul class="nav-links">
        ${pages.map(p => {
          const href = isIndex
            ? (p.label === 'Home' ? '#hero' : 'pages/' + p.href.replace('../',''))
            : p.href;
          return `<li><a href="${href}" class="${activePage === p.label ? 'active' : ''}">${p.label}</a></li>`;
        }).join('')}
      </ul>
      <div class="nav-actions">
        <span class="nav-phone">Call <span>+1 (212) 555-0180</span></span>
        <a href="${isIndex ? 'pages/contact.html' : 'contact.html'}" class="btn btn-gold">List Property</a>
      </div>
      <button class="nav-toggle" id="navToggle" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
    </div>
    <!-- Mobile Menu -->
    <div class="mobile-menu" id="mobileMenu">
      <ul>
        ${pages.map(p => {
          const href = isIndex
            ? (p.label === 'Home' ? '#hero' : 'pages/' + p.href.replace('../',''))
            : p.href;
          return `<li><a href="${href}">${p.label}</a></li>`;
        }).join('')}
        <li><a href="${isIndex ? 'pages/contact.html' : 'contact.html'}" class="mobile-cta">List Property</a></li>
      </ul>
    </div>
  </nav>`;

  document.body.insertAdjacentHTML('afterbegin', navHTML);

  // Mobile menu
  document.getElementById('navToggle').addEventListener('click', () => {
    document.getElementById('mobileMenu').classList.toggle('open');
  });
}

// ── FOOTER INJECTION ─────────────────────────────────────────
function injectFooter() {
  const isIndex = !window.location.pathname.includes('/pages/');
  const base = isIndex ? 'pages/' : '';
  const footerHTML = `
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="${isIndex ? '#' : '../index.html'}" class="nav-logo">Meridian <span>Realty</span></a>
          <p>Your trusted partner in real estate. From first homes to investment portfolios, we guide every step of your journey.</p>
          <div class="socials">
            <a href="#" class="social-btn" aria-label="Instagram">&#9670;</a>
            <a href="#" class="social-btn" aria-label="LinkedIn">in</a>
            <a href="#" class="social-btn" aria-label="X">✕</a>
            <a href="#" class="social-btn" aria-label="Facebook">f</a>
          </div>
        </div>
        <div class="footer-col">
          <h5>Properties</h5>
          <ul>
            <li><a href="${base}properties.html?type=sale">For Sale</a></li>
            <li><a href="${base}properties.html?type=rent">For Rent</a></li>
            <li><a href="${base}properties.html?type=commercial">Commercial</a></li>
            <li><a href="${base}properties.html">All Listings</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h5>Company</h5>
          <ul>
            <li><a href="${base}agents.html">Our Agents</a></li>
            <li><a href="${base}contact.html">Contact</a></li>
            <li><a href="#">Market Reports</a></li>
            <li><a href="#">Careers</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h5>Resources</h5>
          <ul>
            <li><a href="${base}calculator.html">Mortgage Calc</a></li>
            <li><a href="#">Buyer's Guide</a></li>
            <li><a href="#">Seller's Guide</a></li>
            <li><a href="#">Blog</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2026 Meridian Realty Group. All rights reserved.</p>
        <div>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Equal Housing Opportunity</a>
        </div>
      </div>
    </div>
  </footer>`;
  document.body.insertAdjacentHTML('beforeend', footerHTML);
}

// ── SCROLL REVEAL ─────────────────────────────────────────────
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.08 });
  els.forEach(el => obs.observe(el));
}

// ── PROP CARD RENDERER ────────────────────────────────────────
function renderPropCard(p) {
  const badgeClass = p.type === 'sale' ? 'badge-sale' : p.type === 'rent' ? 'badge-rent' : 'badge-commercial';
  const badgeLabel = p.type === 'sale' ? 'For Sale' : p.type === 'rent' ? 'For Rent' : 'Commercial';
  const bedsHtml = p.beds ? `
    <div class="prop-feat">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 22V8a2 2 0 012-2h14a2 2 0 012 2v14M3 16h18M3 10h18"/></svg>
      ${p.beds} Bed${p.beds > 1 ? 's' : ''}
    </div>` : '';

  return `
  <article class="prop-card reveal" data-id="${p.id}" data-type="${p.type}" data-proptype="${p.propType}" data-price="${p.price}">
    <div class="prop-img">
      <img src="${p.img}" alt="${p.title}" loading="lazy"/>
      <span class="prop-badge ${badgeClass}">${badgeLabel}</span>
      <button class="prop-save" onclick="toggleSave(${p.id}, this)" aria-label="Save">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
      </button>
    </div>
    <div class="prop-body">
      <div class="prop-price">${p.priceDisplay}</div>
      <div class="prop-name">${p.title}</div>
      <div class="prop-loc">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
        ${p.city}
      </div>
      <div class="prop-feats">
        ${bedsHtml}
        <div class="prop-feat">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12h16M4 8h16M4 16h16"/></svg>
          ${p.baths} Bath${p.baths > 1 ? 's' : ''}
        </div>
        <div class="prop-feat">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="1"/></svg>
          ${p.sqft.toLocaleString()} sqft
        </div>
      </div>
    </div>
    <a href="property-detail.html?id=${p.id}" class="prop-overlay-link" aria-label="View ${p.title}"></a>
  </article>`;
}

// ── SAVE TOGGLE ───────────────────────────────────────────────
function toggleSave(id, btn) {
  event.stopPropagation();
  btn.classList.toggle('saved');
}

// ── MORTGAGE CALCULATOR ───────────────────────────────────────
function calcMortgage({ price, downPct, rate, termYrs, tax = 6000, ins = 1800 }) {
  const down = price * downPct / 100;
  const loan = price - down;
  const months = termYrs * 12;
  const mr = rate / 100 / 12;
  let pi = mr > 0
    ? loan * mr * Math.pow(1 + mr, months) / (Math.pow(1 + mr, months) - 1)
    : loan / months;
  const taxMo = tax / 12;
  const insMo = ins / 12;
  const total = pi + taxMo + insMo;
  const totalInt = pi * months - loan;
  return { total, pi, taxMo, insMo, loan, totalInt, down };
}

function fmtUSD(n) {
  return '$' + Math.round(n).toLocaleString();
}

// ── MOBILE NAV STYLES (injected) ──────────────────────────────
(function injectMobileStyles() {
  const style = document.createElement('style');
  style.textContent = `
    .mobile-menu {
      display: none;
      position: absolute;
      top: var(--nav-h);
      left: 0; right: 0;
      background: rgba(9,9,12,0.97);
      border-bottom: 1px solid var(--border);
      backdrop-filter: blur(24px);
      padding: 16px 0 24px;
    }
    .mobile-menu.open { display: block; }
    .mobile-menu ul { list-style: none; }
    .mobile-menu ul li a {
      display: block;
      padding: 14px 32px;
      font-size: 14px;
      font-weight: 400;
      letter-spacing: 0.08em;
      color: var(--text2);
      transition: color 0.2s;
    }
    .mobile-menu ul li a:hover { color: var(--gold); }
    .mobile-menu .mobile-cta {
      margin: 12px 32px 0;
      display: block;
      background: var(--gold);
      color: #09090c !important;
      text-align: center;
      padding: 14px 24px !important;
      font-weight: 600 !important;
      letter-spacing: 0.1em;
    }
    .prop-overlay-link {
      position: absolute;
      inset: 0;
      z-index: 1;
    }
    .prop-save { z-index: 2; position: relative; }
    .prop-badge { z-index: 2; position: relative; }
  `;
  document.head.appendChild(style);
})();

// ── INIT ON LOAD ──────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initReveal();
});
