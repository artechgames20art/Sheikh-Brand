"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

const WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923700568670").replace(/[^\d]/g, "");

const waLink = (text) =>
  WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ""}`
    : "";

const PRODUCTS = [
  {
    id: "rlx-blush",
    name: "RLX Quartz — Blush Rose",
    category: "Watches",
    price: 2499,
    compareAt: 3499,
    image: "/images/watch-blush.jpg",
    tag: "Launch Offer",
    short: "Soft rose skeleton dial with a two-tone steel & gold bracelet.",
    description:
      "A premium luxury-look quartz watch with an elegant skeleton dial, working date and a polished two-tone bracelet. Built for everyday shine without the luxury price tag.",
    features: ["Premium luxury look", "Quartz movement", "Working date", "Elegant skeleton dial"]
  },
  {
    id: "rlx-black",
    name: "RLX Quartz — Midnight Black",
    category: "Watches",
    price: 2499,
    compareAt: 3499,
    image: "/images/watch-black.jpg",
    tag: "Best Seller",
    short: "Bold black dial with rose-gold gears and a statement bracelet.",
    description:
      "The black dial version brings maximum contrast — rose-gold mechanical detailing, a clean date window and a bracelet that catches light from every angle.",
    features: ["Premium luxury look", "Quartz movement", "Working date", "Elegant skeleton dial"]
  },
  {
    id: "rlx-red",
    name: "RLX Quartz — Crimson Red",
    category: "Watches",
    price: 2499,
    compareAt: 3499,
    image: "/images/watch-red.jpg",
    tag: "Limited Stock",
    short: "Deep crimson dial with exposed gears and a refined two-tone finish.",
    description:
      "A rich red dial with visible gear work and a two-tone steel bracelet. Limited launch stock — once this colour sells out, it may not return.",
    features: ["Premium luxury look", "Quartz movement", "Working date", "Elegant skeleton dial"]
  }
];

const CATEGORIES = [
  {
    name: "Watches",
    title: "Watches",
    text: "Launch collection — premium quartz watches with skeleton dials and two-tone bracelets.",
    image: "/images/watch-black.jpg",
    cta: "Shop watches"
  },
  {
    name: "Clothing",
    title: "Clothing",
    text: "Premium clothing essentials designed around one idea: Wear Your Style.",
    cta: "Coming soon"
  },
  {
    name: "Accessories",
    title: "Accessories",
    text: "Finishing touches that complete the Sheikh Brand look — dropping next.",
    cta: "Coming soon"
  },
  {
    name: "New Arrivals",
    title: "New Arrivals",
    text: "Fresh drops, limited colours and launch-only pricing across the brand.",
    cta: "See what's new"
  }
];

const WHY = [
  {
    title: "Cash on Delivery",
    text: "Pay at your doorstep. No advance payment needed on launch orders across Pakistan."
  },
  {
    title: "All Pakistan Delivery",
    text: "Fast, tracked delivery from Karachi to Khyber — cities and towns alike."
  },
  {
    title: "Premium Finish",
    text: "Polished two-tone bracelets, skeleton dials and luxury detailing on every piece."
  },
  {
    title: "Limited Stock",
    text: "Launch colours are produced in small batches. When they're gone, they're gone."
  }
];

const FAQS = [
  {
    q: "How do I order?",
    a: "Add your favourite piece to the cart and checkout with your name, phone and address. Your order opens directly in WhatsApp so our team can confirm it instantly — or simply message us on WhatsApp."
  },
  {
    q: "Is Cash on Delivery available?",
    a: "Yes. COD is available on all launch orders across Pakistan. You pay only when your order reaches you."
  },
  {
    q: "What is the launch price?",
    a: "The RLX Quartz Watch is Rs. 3,499 at retail, but during the special launch offer it is only Rs. 2,499 — a saving of Rs. 1,000."
  },
  {
    q: "Is Sheikh Brand only watches?",
    a: "No. Watches are our launch category. Sheikh Brand is a premium clothing & lifestyle label — clothing and accessories collections are on the way."
  }
];

function Icon({ d, size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const icons = {
  cart: "M6 7h15l-1.5 9h-12L5 3H2m4 18a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm11 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z",
  menu: "M4 6h16M4 12h16M4 18h16",
  close: "M6 6l12 12M18 6L6 18",
  check: "M5 12l4 4L19 6",
  truck: "M3 7h11v8H3zM14 10h4l3 3v2h-7zM7 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm10 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
  cash: "M3 7h18v10H3zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-7-4h.01M19 13h.01",
  sparkle: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3ZM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v5l3 2",
  shirt: "M8 3 3 8l3 3 1-2v12h10V9l1 2 3-3-5-5a3 3 0 0 1-6 0Z",
  bag: "M6 8h12l-1 13H7L6 8Zm3 0V6a3 3 0 0 1 6 0v2",
  watch: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v5l3 2M9 3h6M9 21h6",
  arrow: "M5 12h14M13 6l6 6-6 6",
  whatsapp: "M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Zm4.2 12.2c-.2.6-1.3 1.1-1.9 1.1-.5.1-1.1.2-3.7-.8-3.1-1.2-5.1-4.4-5.2-4.6-.2-.2-1.3-1.7-1.3-3.2 0-1.5.8-2.3 1.1-2.6.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.9 1.5 2 2.4 1.4 1.2 2.5 1.6 2.9 1.8.3.2.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .2 0 .7-.2 1.1Z"
};

function formatPKR(n) {
  return `Rs. ${n.toLocaleString("en-PK")}`;
}

export default function Home() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(PRODUCTS[0]);
  const [openFaq, setOpenFaq] = useState(0);
  const [notice, setNotice] = useState("");
  const [orderText, setOrderText] = useState("");
  const [form, setForm] = useState({ name: "", phone: "", city: "", address: "", note: "" });

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("sheikh-cart") || "[]");
      if (Array.isArray(saved)) setCart(saved);
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("sheikh-cart", JSON.stringify(cart));
    } catch {}
  }, [cart]);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in-view")),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [filter]);

  const cartCount = useMemo(() => cart.reduce((s, i) => s + i.qty, 0), [cart]);
  const cartTotal = useMemo(
    () => cart.reduce((s, i) => s + i.qty * (PRODUCTS.find((p) => p.id === i.id)?.price || 0), 0),
    [cart]
  );

  const filtered = useMemo(() => {
    if (filter === "All" || filter === "Watches") return PRODUCTS;
    return [];
  }, [filter]);

  function addToCart(product, qty = 1, open = false) {
    setCart((prev) => {
      const found = prev.find((i) => i.id === product.id);
      if (found) return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + qty } : i));
      return [...prev, { id: product.id, qty }];
    });
    setNotice(`${product.name} added to cart.`);
    if (open) setCartOpen(true);
    window.setTimeout(() => setNotice(""), 2600);
  }

  function setQty(id, qty) {
    setCart((prev) =>
      qty <= 0 ? prev.filter((i) => i.id !== id) : prev.map((i) => (i.id === id ? { ...i, qty } : i))
    );
  }

  function buildOrderMessage() {
    const lines = cart.map((i) => {
      const p = PRODUCTS.find((x) => x.id === i.id);
      return p ? `• ${p.name} x${i.qty} — ${formatPKR(p.price * i.qty)}` : "";
    }).filter(Boolean);
    return [
      "Assalam-o-Alaikum SHEIKH BRAND! I want to place an order:",
      "",
      ...lines,
      "",
      `Total: ${formatPKR(cartTotal)}`,
      `Name: ${form.name || "-"}`,
      `Phone: ${form.phone || "-"}`,
      `City: ${form.city || "-"}`,
      `Address: ${form.address || "-"}`,
      form.note ? `Note: ${form.note}` : "",
      "",
      "Payment: Cash on Delivery"
    ].filter(Boolean).join("\n");
  }

  function placeOrder() {
    if (!cart.length) return;
    if (!form.name || !form.phone || !form.address) {
      setNotice("Please fill your name, phone and address to continue.");
      return;
    }
    const text = buildOrderMessage();
    setOrderText(text);
    if (WHATSAPP_NUMBER) {
      window.open(waLink(text), "_blank");
      setNotice("Opening WhatsApp — your order is ready to send.");
    } else {
      setNotice("WhatsApp number is not set yet. Copy the order message below and send it to us.");
    }
    try {
      localStorage.setItem("sheikh-last-order", JSON.stringify({ text, at: new Date().toISOString() }));
    } catch {}
  }

  async function copyOrder() {
    try {
      await navigator.clipboard.writeText(orderText || buildOrderMessage());
      setNotice("Order message copied.");
    } catch {
      setNotice("Copy failed — please copy the message manually.");
    }
  }

  return (
    <main>
      <div className="announce">
        <strong>SPECIAL LAUNCH OFFER</strong> — RLX Quartz Watch only <strong>Rs. 2,499</strong> (was Rs. 3,499) • Cash on Delivery • All Pakistan Delivery
      </div>

      <header className="header">
        <div className="wrap header-inner">
          <a className="brand" href="#top" aria-label="Sheikh Brand home">
            <span className="brand-mark">
              <Image src="/images/logo.jpg" alt="Sheikh Brand logo" width={54} height={54} priority />
            </span>
            <span className="brand-name">
              <b className="serif">SHEIKH</b>
              <span>Brand</span>
            </span>
          </a>

          <nav className="nav" aria-label="Primary">
            <a href="#top">Home</a>
            <a href="#shop">Shop</a>
            <a href="#categories">Categories</a>
            <a href="#offer">Offer</a>
            <a href="#faq">FAQ</a>
          </nav>

          <div className="header-actions">
            <button className="icon-btn" onClick={() => setCartOpen(true)} aria-label="Open cart">
              <Icon d={icons.cart} />
              {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
            </button>
            <button className="icon-btn menu-btn" onClick={() => setMenuOpen((v) => !v)} aria-label="Toggle menu">
              <Icon d={menuOpen ? icons.close : icons.menu} />
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Mobile">
            <a href="#top" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#shop" onClick={() => setMenuOpen(false)}>Shop</a>
            <a href="#categories" onClick={() => setMenuOpen(false)}>Categories</a>
            <a href="#offer" onClick={() => setMenuOpen(false)}>Offer</a>
            <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
          </nav>
        )}
      </header>

      <section className="hero" id="top">
        <div className="wrap hero-grid">
          <div className="reveal in-view">
            <span className="eyebrow">Premium Clothing • Wear Your Style</span>
            <h1 className="serif">
              SHEIKH <span className="gold-text">BRAND</span>
            </h1>
            <p className="hero-copy">
              A premium clothing & lifestyle label built for people who lead with style.
              Our launch drop — the <strong>RLX Quartz Watch</strong> — brings a luxury skeleton dial,
              two-tone bracelet and working date at a launch-only price.
            </p>
            <div className="hero-cta">
              <a className="btn btn-gold" href="#shop">Shop the Launch <Icon d={icons.arrow} size={18} /></a>
              <a className="btn btn-ghost" href="#categories">Explore Categories</a>
            </div>
            <div className="hero-points">
              <span className="pill"><Icon d={icons.cash} size={16} /> Cash on Delivery</span>
              <span className="pill"><Icon d={icons.truck} size={16} /> All Pakistan Delivery</span>
              <span className="pill"><Icon d={icons.clock} size={16} /> Limited Stock</span>
            </div>
          </div>

          <div className="hero-visual reveal in-view">
            <div className="logo-badge">
              <Image src="/images/logo.jpg" alt="Sheikh Brand crest" width={132} height={132} priority />
            </div>
            <div className="hero-card">
              <Image src="/images/watch-black.jpg" alt="RLX Quartz Watch — Midnight Black" width={1000} height={1333} priority />
              <div className="hero-card-caption">
                <div>
                  <b className="serif">RLX Quartz Watch</b>
                  <span>Premium luxury look • Quartz movement • Working date</span>
                </div>
                <div className="price-chip">
                  <small>Rs. 3,499</small>
                  <b>Rs. 2,499</b>
                </div>
              </div>
            </div>
            <div className="float-card">
              <b>Your Style, Our Identity.</b>
              <p>Launch pricing ends soon. Order today and pay cash when it arrives.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k}>
              Sheikh Brand ✦ Premium Clothing ✦ Wear Your Style ✦ Cash on Delivery ✦ All Pakistan ✦ Limited Stock ✦
            </span>
          ))}
        </div>
      </div>

      <section className="section" id="categories">
        <div className="wrap">
          <div className="reveal">
            <span className="eyebrow">Shop by Category</span>
            <h2 className="h2 serif">More than watches. <span className="gold-text">A full brand.</span></h2>
            <p className="lead">Sheikh Brand is a multi-product premium label. Watches lead the launch — clothing and accessories are next.</p>
          </div>
          <div className="cat-grid">
            {CATEGORIES.map((c, i) => (
              <article className="cat-card reveal" key={c.name}>
                {c.image && <Image src={c.image} alt={c.title} width={600} height={800} />}
                <div className="cat-icon">
                  <Icon d={i === 0 ? icons.watch : i === 1 ? icons.shirt : i === 2 ? icons.bag : icons.sparkle} size={26} />
                </div>
                <h3 className="serif">{c.title}</h3>
                <p>{c.text}</p>
                <a className="cat-link" href={c.name === "Watches" || c.name === "New Arrivals" ? "#shop" : "#offer"}>{c.cta} →</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="featured" style={{ paddingTop: 20 }}>
        <div className="wrap featured">
          <div className="reveal">
            <div className="gallery">
              <span className="gallery-badge">Special Launch Offer</span>
              <Image src={selected.image} alt={selected.name} width={1000} height={1333} />
            </div>
            <div className="thumbs">
              {PRODUCTS.map((p) => (
                <button key={p.id} className={`thumb ${selected.id === p.id ? "active" : ""}`} onClick={() => setSelected(p)} aria-label={`View ${p.name}`}>
                  <Image src={p.image} alt={p.name} width={300} height={400} />
                </button>
              ))}
            </div>
          </div>

          <div className="reveal">
            <span className="eyebrow">Featured Product</span>
            <h2 className="h2 serif">{selected.name}</h2>
            <p className="lead">{selected.description}</p>
            <div className="variant-row" aria-label="Choose colour">
              {PRODUCTS.map((p) => (
                <button key={p.id} className={`variant ${selected.id === p.id ? "active" : ""}`} onClick={() => setSelected(p)}>
                  {p.name.split("—")[1]?.trim() || p.name}
                </button>
              ))}
            </div>
            <div className="price-row">
              <span className="price">{formatPKR(selected.price)}</span>
              <span className="compare">{formatPKR(selected.compareAt)}</span>
              <span className="save">Save {formatPKR(selected.compareAt - selected.price)}</span>
            </div>
            <div className="feature-list">
              {selected.features.map((f) => (
                <div className="feature-item" key={f}><Icon d={icons.check} size={18} />{f}</div>
              ))}
            </div>
            <div className="buy-row">
              <button className="btn btn-gold" onClick={() => addToCart(selected, 1, true)}>Add to Cart</button>
              <button className="btn btn-ghost" onClick={() => addToCart(selected, 1, true)}><Icon d={icons.whatsapp} size={18} /> Buy on WhatsApp</button>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="shop" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <div className="shop-head reveal">
            <div>
              <span className="eyebrow">The Collection</span>
              <h2 className="h2 serif">Launch <span className="gold-text">Collection</span></h2>
              <p className="lead">Three dial colours. One signature bracelet. Limited launch stock.</p>
            </div>
            <div className="filters" role="tablist" aria-label="Product filters">
              {["All", "Watches", "Clothing", "Accessories"].map((f) => (
                <button key={f} className={`filter ${filter === f ? "active" : ""}`} onClick={() => setFilter(f)}>{f}</button>
              ))}
            </div>
          </div>

          <div className="product-grid">
            {filtered.map((p) => (
              <article className="product-card reveal" key={p.id}>
                <div className="product-media">
                  <span className="tag">{p.tag}</span>
                  <Image src={p.image} alt={p.name} width={800} height={1067} />
                </div>
                <div className="product-body">
                  <h3 className="serif">{p.name}</h3>
                  <p>{p.short}</p>
                  <div className="product-meta">
                    <div className="product-price">{formatPKR(p.price)}<small>{formatPKR(p.compareAt)}</small></div>
                    <span className="pill"><Icon d={icons.check} size={15} /> In Stock</span>
                  </div>
                  <div className="card-actions">
                    <button className="btn btn-gold" onClick={() => addToCart(p)}>Add to Cart</button>
                    <button className="btn btn-dark" onClick={() => addToCart(p, 1, true)}>Buy Now</button>
                  </div>
                </div>
              </article>
            ))}

            {filter !== "All" && filter !== "Watches" && (
              <article className="soon-card reveal">
                <div className="cat-icon"><Icon d={filter === "Clothing" ? icons.shirt : icons.bag} size={26} /></div>
                <h3 className="serif">{filter} — Dropping Soon</h3>
                <p>The {filter.toLowerCase()} collection is in production. Join the launch list on WhatsApp and be first to shop it.</p>
                <a className="btn btn-gold" href="#offer">Get Notified</a>
              </article>
            )}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <div className="reveal">
            <span className="eyebrow">Why Sheikh Brand</span>
            <h2 className="h2 serif">Luxury you can <span className="gold-text">trust.</span></h2>
          </div>
          <div className="why-grid">
            {WHY.map((w, i) => (
              <article className="why-card reveal" key={w.title}>
                <Icon d={[icons.cash, icons.truck, icons.sparkle, icons.clock][i]} size={28} />
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="offer" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <div className="offer-band reveal">
            <div>
              <span className="eyebrow">Limited Time</span>
              <h2 className="h2 serif">Launch price: <span className="gold-text">Rs. 2,499</span></h2>
              <p className="lead">Premium luxury look, quartz movement, working date and an elegant skeleton dial — for Rs. 1,000 less than retail. Cash on Delivery, all across Pakistan.</p>
              <div className="buy-row">
                <a className="btn btn-gold" href="#shop">Order Now <Icon d={icons.arrow} size={18} /></a>
                <a className="btn btn-ghost" href="#faq">Delivery & COD Info</a>
              </div>
            </div>
            <div className="offer-price">
              <div className="old">Rs. 3,499</div>
              <div className="big serif">Rs. 2,499</div>
              <p style={{ color: "var(--muted)", margin: "12px 0 0" }}>You save Rs. 1,000 today</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="faq" style={{ paddingTop: 20 }}>
        <div className="wrap faq-grid">
          <div className="reveal">
            <span className="eyebrow">Good to Know</span>
            <h2 className="h2 serif">Questions, <span className="gold-text">answered.</span></h2>
            <p className="lead">Everything you need to know before you order. Still unsure? Message us on WhatsApp — we reply fast.</p>
            <div className="buy-row">
              <a className="btn btn-gold" href={waLink("Assalam-o-Alaikum SHEIKH BRAND! I have a question about your launch collection.")} target="_blank" rel="noopener noreferrer"><Icon d={icons.whatsapp} size={18} /> Chat on WhatsApp</a>
            </div>
          </div>
          <div className="faq-list reveal">
            {FAQS.map((f, i) => (
              <div className="faq" key={f.q}>
                <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i}>
                  {f.q}<span>{openFaq === i ? "−" : "+"}</span>
                </button>
                {openFaq === i && <p>{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <a className="brand" href="#top">
                <span className="brand-mark"><Image src="/images/logo.jpg" alt="Sheikh Brand logo" width={54} height={54} /></span>
                <span className="brand-name"><b className="serif">SHEIKH</b><span>Brand</span></span>
              </a>
              <p>Premium clothing & lifestyle essentials. Your Style, Our Identity.</p>
            </div>
            <div>
              <h4>Shop</h4>
              <div className="footer-links">
                <a href="#shop">Watches</a>
                <a href="#categories">Clothing</a>
                <a href="#categories">Accessories</a>
                <a href="#offer">Launch Offer</a>
              </div>
            </div>
            <div>
              <h4>Help</h4>
              <div className="footer-links">
                <a href="#faq">Delivery & COD</a>
                <a href="#faq">How to Order</a>
                <a href="#featured">Featured Product</a>
              </div>
            </div>
            <div>
              <h4>Contact</h4>
              <p>Order on WhatsApp for the fastest response. Cash on Delivery available across Pakistan.</p>
              <a className="btn btn-gold" href={waLink("Assalam-o-Alaikum SHEIKH BRAND! I want to know more about your products.")} target="_blank" rel="noopener noreferrer"><Icon d={icons.whatsapp} size={18} /> Chat on WhatsApp</a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} SHEIKH BRAND. All rights reserved.</span>
            <span>Wear Your Style</span>
          </div>
        </div>
      </footer>

      {notice && <div className="notice" style={{ position: "fixed", left: 20, bottom: 20, zIndex: 100, maxWidth: 360 }}>{notice}</div>}

      {cartOpen && (
        <>
          <div className="drawer-backdrop" onClick={() => setCartOpen(false)} />
          <aside className="drawer" aria-label="Shopping cart">
            <div className="drawer-head">
              <h3 className="serif" style={{ margin: 0 }}>Your Cart ({cartCount})</h3>
              <button className="icon-btn" onClick={() => setCartOpen(false)} aria-label="Close cart"><Icon d={icons.close} /></button>
            </div>
            <div className="drawer-body">
              {cart.length === 0 ? (
                <div className="empty">
                  <p>Your cart is empty.</p>
                  <a className="btn btn-gold" href="#shop" onClick={() => setCartOpen(false)}>Start Shopping</a>
                </div>
              ) : (
                <>
                  {cart.map((item) => {
                    const p = PRODUCTS.find((x) => x.id === item.id);
                    if (!p) return null;
                    return (
                      <div className="cart-item" key={item.id}>
                        <Image src={p.image} alt={p.name} width={86} height={104} />
                        <div>
                          <b>{p.name}</b>
                          <p style={{ color: "var(--muted)", margin: "6px 0 10px" }}>{formatPKR(p.price)} each</p>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                            <span className="qty">
                              <button onClick={() => setQty(item.id, item.qty - 1)} aria-label="Decrease quantity">−</button>
                              {item.qty}
                              <button onClick={() => setQty(item.id, item.qty + 1)} aria-label="Increase quantity">+</button>
                            </span>
                            <b>{formatPKR(p.price * item.qty)}</b>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  <div className="form-grid">
                    <div className="field"><label htmlFor="name">Full Name</label><input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" /></div>
                    <div className="field"><label htmlFor="phone">Phone / WhatsApp</label><input id="phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="03XX XXXXXXX" /></div>
                    <div className="field"><label htmlFor="city">City</label><input id="city" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="e.g. Lahore" /></div>
                    <div className="field"><label htmlFor="address">Complete Address</label><textarea id="address" rows="3" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="House, street, area..." /></div>
                    <div className="field"><label htmlFor="note">Note (optional)</label><input id="note" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder="Anything we should know?" /></div>
                  </div>

                  {orderText && (
                    <div style={{ marginTop: 16 }}>
                      <div className="field"><label>Order Message</label><textarea readOnly rows="8" value={orderText} /></div>
                      <button className="btn btn-ghost" style={{ marginTop: 10, width: "100%" }} onClick={copyOrder}>Copy Order Message</button>
                    </div>
                  )}
                </>
              )}
            </div>
            {cart.length > 0 && (
              <div className="drawer-foot">
                <div className="total-row"><span>Total</span><span>{formatPKR(cartTotal)}</span></div>
                <p style={{ margin: 0, color: "var(--muted)", fontSize: 13 }}>Cash on Delivery • Delivery charges confirmed on WhatsApp</p>
                <button className="btn btn-gold" onClick={placeOrder}><Icon d={icons.whatsapp} size={18} /> Place Order on WhatsApp</button>
              </div>
            )}
          </aside>
        </>
      )}
    </main>
  );
}
