# Meridian Realty Group

A professional, multi-page real estate brokerage website built with vanilla HTML, CSS, and JavaScript. Deployed on Vercel.

## Live Site

> Your Vercel URL will appear here after first deploy

## Pages

| Page | File | Description |
|------|------|-------------|
| Home | `index.html` | Hero, search, featured listings, agents preview |
| Properties | `pages/properties.html` | Full listings with sidebar filters |
| Property Detail | `pages/property-detail.html` | Individual property view |
| Agents | `pages/agents.html` | Team profiles & contact |
| Calculator | `pages/calculator.html` | Mortgage calculator + amortization |
| Contact | `pages/contact.html` | Inquiry form & office info |

## Project Structure

```
meridian-realty/
├── index.html
├── vercel.json
├── .gitignore
├── css/
│   ├── global.css       ← Design system, nav, footer, cards
│   └── home.css         ← Homepage styles
├── js/
│   ├── global.js        ← Shared data, utilities, nav/footer
│   └── home.js          ← Homepage logic
└── pages/
    ├── properties.html
    ├── property-detail.html
    ├── agents.html
    ├── calculator.html
    └── contact.html
```

## Local Development

No build tools needed. Just open `index.html` in your browser or use a local server:

```bash
# Option 1: Python
python -m http.server 3000

# Option 2: Node
npx serve .

# Option 3: VS Code
# Install "Live Server" extension → right-click index.html → Open with Live Server
```

## Deploying to Vercel

### First Deploy (via GitHub)

1. Push this repo to GitHub (see GITHUB_SETUP.md)
2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import your GitHub repository
4. Leave all settings as default — Vercel auto-detects static sites
5. Click **Deploy**

### Subsequent Deploys

Every `git push` to the `main` branch automatically triggers a new deploy on Vercel.

```bash
git add .
git commit -m "Update property listings"
git push
```

## Customization

### Updating Property Listings
Edit the `PROPERTIES` array in `js/global.js` — each property object contains:
```javascript
{
  id, title, address, city, price, priceDisplay,
  type,        // "sale" | "rent" | "commercial"
  propType,    // "House" | "Apartment" | "Condo" | "Office" | "Retail"
  beds, baths, sqft, img, featured,
  year, garage, lot, description, features, agent
}
```

### Updating Agent Profiles
Edit the `AGENTS` array in `js/global.js`.

### Changing Colors / Branding
Edit CSS variables at the top of `css/global.css`:
```css
:root {
  --gold:  #c8a96e;   /* Primary accent */
  --bg:    #09090c;   /* Main background */
  --text:  #eeebe4;   /* Body text */
}
```

## Tech Stack

- **HTML5** — Semantic markup
- **CSS3** — Custom properties, Grid, Flexbox, animations
- **Vanilla JS** — No frameworks, no dependencies
- **Fonts** — Playfair Display + Jost (Google Fonts)
- **Hosting** — Vercel (static)

## Next Steps

- [ ] Connect real property data via Airtable or Supabase
- [ ] Wire contact form to Formspree or Resend
- [ ] Add Google Maps to property detail & contact pages
- [ ] Add Google Analytics
- [ ] Set up custom domain

---

© 2026 Meridian Realty Group
