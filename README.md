# SHEIKH BRAND — Premium Luxury E-Commerce

A world-class luxury shopping experience for **SHEIKH BRAND**: a fully functional
e-commerce platform built with Next.js 14, featuring a Three.js 3D watch showcase,
GSAP/Framer Motion animations, a working cart & checkout, WhatsApp order integration,
and a complete admin dashboard.

## ✦ Design Language

- **Light, sophisticated theme** — premium ivory & off-white backgrounds, champagne
  gold accents, white product sections, black/charcoal typography, warm beige neutrals
- **Luxury details** — gold animated dividers, glass-like elements, soft shadows,
  3D card tilt, scroll-reveal animations, parallax and a cinematic pinned horizontal
  product showcase
- **Typography** — Cormorant Garamond (serif display) + Jost (sans)

## ✦ Features

| Area | What's included |
| --- | --- |
| **Hero** | Full-screen animated hero with a real **Three.js 3D rotating watch** (drag to rotate, auto-rotate), gold animated details, *Explore Collection* & *Shop Now* |
| **Animations** | GSAP ScrollTrigger parallax + pinned horizontal showcase, Framer Motion reveals, 3D card tilt, smooth scroll (Lenis), floating elements, animated gold lines |
| **Collections** | Watches, Premium Accessories, New Arrivals, Best Sellers, Exclusive Collection — premium product cards with images, colours, price, wishlist, quick add-to-cart |
| **Product pages** | Image gallery, **interactive 3D viewer** (360-style, where suitable), specs, colour variants, quantity selector, Add to Cart, Buy Now, related products |
| **Shopping** | Functional cart (add/remove/update quantities), multi-step checkout (customer info → shipping → order summary), order confirmation with live status tracker |
| **WhatsApp integration** | Every order generates a composed WhatsApp message; auto-dispatched to a configurable webhook, with a one-tap wa.me link |
| **Admin dashboard** | Secure login, dashboard stats, product CRUD with image upload, category management, order management with status updates, featured-product toggles |
| **Pages** | Home, Shop All, Categories, Featured, Best Sellers, New Arrivals, Exclusive, About, Contact, FAQ, Wishlist, Checkout, Order Confirmation, Admin |
| **Quality** | Fully responsive (mobile → desktop), SEO (metadata, sitemap, robots), optimized images, no broken links, no placeholder products |

## ✦ Getting Started

```bash
npm install
cp .env.example .env    # then edit as needed
npm run dev             # development → http://localhost:3000
# or
npm run build && npm run start   # production
```

### Admin Dashboard

**How to log in (procedure):**

1. Open the running website in your browser.
2. Go to the **Admin Dashboard** link in the footer, or visit **`/admin`** directly
   (e.g. `http://localhost:3000/admin`).
3. You will be redirected to the sign-in page — enter the admin password and press
   **Sign In**.
4. Default development password: **`sheikh2026`** (configure your own via the
   `ADMIN_PASSWORD` variable in `.env`, then restart the server).
5. From the dashboard you can manage **Products** (add / edit / upload images /
   update prices / toggle featured), **Orders** (view customer info, update order
   status), and **Categories**. Every change appears live on the storefront.

- All admin actions are authenticated via signed session cookies and are
  reflected live on the storefront.
- To sign out, use **Sign Out** in the admin sidebar.

### WhatsApp Order Integration

Configure in `.env`:

- `WA_NUMBER` — business WhatsApp number (international format, e.g. `923001234567`).
  When set, the confirmation page and admin dashboard expose a working **Send via
  WhatsApp** deep link.
- `WA_WEBHOOK_URL` — optional endpoint (Twilio / Meta Cloud API wrapper). Every new
  order POSTs `{ to, text, order }` to it automatically.

Without a webhook configured, the order message is still composed and persisted, and
can be copied or sent manually — the order itself is always recorded.

## ✦ Tech Stack

- **Next.js 14** (App Router) · **React 18** · **TypeScript**
- **Three.js** — procedural luxury watch model with environment reflections
- **GSAP + ScrollTrigger** — parallax & pinned horizontal showcase
- **Framer Motion** — reveals, page/section transitions, cart drawer
- **Lenis** — smooth scrolling
- **Zustand** — cart & wishlist state (localStorage-persisted)
- **Tailwind CSS** — design system

## ✦ Data & Storage

- `data/products.json` — product catalogue (seeded; editable via admin)
- `data/categories.json` — categories
- `data/orders.json` — orders (runtime, git-ignored)
- `data/media/` — admin image uploads, served via `/media/...` (git-ignored)
- Seed product photography lives in `public/images/products/`

## ✦ Project Structure

```
app/                  route pages + API routes (products, orders, categories, admin, media)
components/           hero, home sections, product, cart, admin, layout, ui
lib/                  types, data layer, auth, whatsapp, formatting, hooks
store/                zustand cart + wishlist stores
data/                 JSON catalogue, orders, uploads
public/images/products/   product photography
```

---

© SHEIKH BRAND. Crafted with precision.
