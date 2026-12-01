"use client";

import { useRef, useState } from "react";
import Image from "next/image";

/* ---------- data (copy + prices exactly as in the design) ---------- */

const NAV_LINKS = [
  { label: "Home", href: "#home", active: true },
  { label: "Shop", href: "#shop" },
  { label: "Women", href: "#categories" },
  { label: "Men", href: "#men" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const CATEGORIES = [
  { name: "Women", img: "/images/cat_women.jpg" },
  { name: "Men", img: "/images/cat_men.jpg" },
  { name: "Fashion", img: "/images/cat_fashion.jpg" },
  { name: "Accessories", img: "/images/cat_accessories.jpg" },
];

const PRODUCTS = [
  {
    id: "dress",
    name: "Elegant Embroidered Dress",
    price: 49.99,
    oldPrice: 69.99,
    img: "/images/prod_dress.jpg",
    w: 99,
    h: 94,
  },
  {
    id: "polo",
    name: "Classic Polo T-Shirt",
    price: 29.99,
    oldPrice: 39.99,
    img: "/images/prod_polo.jpg",
    w: 95,
    h: 108,
  },
  {
    id: "maxi",
    name: "Floral Maxi Dress",
    price: 44.99,
    oldPrice: 59.99,
    img: "/images/prod_maxi.jpg",
    w: 75,
    h: 94,
  },
];

const FEATURES = [
  { title: "Free Shipping", sub: "Above $50", icon: "truck" },
  { title: "Secure Payment", sub: "100% Secure", icon: "shield" },
  { title: "24/7 Support", sub: "Always Here", icon: "headset" },
  { title: "Easy Returns", sub: "Within 7 Days", icon: "heart" },
];

const WHY_CHOOSE = [
  { title: "Premium", sub: "Quality", icon: "hanger" },
  { title: "Trendy Designs", sub: "", icon: "diamond" },
  { title: "Affordable", sub: "Prices", icon: "tag" },
  { title: "Perfect Gift", sub: "Choice", icon: "gift" },
];

const TESTIMONIALS = [
  {
    name: "Sarah Khan",
    initials: "SK",
    quote: "Amazing quality and super fast delivery!",
  },
  {
    name: "Rafiqul Islam",
    initials: "RI",
    quote: "Stylish and affordable. Highly recommended!",
  },
  {
    name: "Ayesha Rahman",
    initials: "AR",
    quote: "Love shopping at Rose Boutique!",
  },
];

/* ---------- inline SVG icons (no emoji) ---------- */

function Icon({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
  const common = {
    className,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    viewBox: "0 0 24 24",
    "aria-hidden": true,
  };
  switch (name) {
    case "search":
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      );
    case "user":
      return (
        <svg {...common}>
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5" />
        </svg>
      );
    case "cart":
      return (
        <svg {...common}>
          <path d="M3 4h2l2.4 12.2A2 2 0 0 0 9.4 18h7.9a2 2 0 0 0 2-1.6L21 8H6" />
          <circle cx="10" cy="21" r="1.4" />
          <circle cx="18" cy="21" r="1.4" />
        </svg>
      );
    case "menu":
      return (
        <svg {...common}>
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      );
    case "close":
      return (
        <svg {...common}>
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      );
    case "truck":
      return (
        <svg {...common}>
          <path d="M2 6h12v10H2zM14 9h4l3 3v4h-7z" />
          <circle cx="6.5" cy="18" r="1.6" />
          <circle cx="17" cy="18" r="1.6" />
        </svg>
      );
    case "shield":
      return (
        <svg {...common}>
          <path d="M12 3 5 6v5c0 4.5 3 8.5 7 10 4-1.5 7-5.5 7-10V6l-7-3z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "headset":
      return (
        <svg {...common}>
          <path d="M4 13a8 8 0 0 1 16 0" />
          <rect x="3" y="13" width="4" height="6" rx="1.5" />
          <rect x="17" y="13" width="4" height="6" rx="1.5" />
          <path d="M19 19a4 4 0 0 1-4 3h-2" />
        </svg>
      );
    case "heart":
      return (
        <svg {...common}>
          <path d="M12 20.5C7 16.5 3.5 13.3 3.5 9.6 3.5 7 5.5 5 8 5c1.6 0 3.1.9 4 2.2C12.9 5.9 14.4 5 16 5c2.5 0 4.5 2 4.5 4.6 0 3.7-3.5 6.9-8.5 10.9z" />
        </svg>
      );
    case "hanger":
      return (
        <svg {...common}>
          <circle cx="12" cy="6" r="2" />
          <path d="M12 8v2m0 0-8 5a2 2 0 0 0 1.2 3.6h13.6A2 2 0 0 0 20 15l-8-5z" />
        </svg>
      );
    case "diamond":
      return (
        <svg {...common}>
          <path d="M7 3h10l3 5-8 13L4 8l3-5z" />
          <path d="M4 8h16M12 21 9 8l3-5 3 5-3 13" />
        </svg>
      );
    case "tag":
      return (
        <svg {...common}>
          <path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9-9-9z" />
          <circle cx="8" cy="8" r="1.6" />
        </svg>
      );
    case "gift":
      return (
        <svg {...common}>
          <rect x="4" y="10" width="16" height="10" rx="1" />
          <path d="M12 10v10M4 14h16M12 10s-4.5.3-5.5-1.5C5.7 6.9 7 5 8.6 5.5 10.5 6.1 12 10 12 10zm0 0s4.5.3 5.5-1.5c.8-1.6-.5-3.5-2.1-3-1.9.6-3.4 4.5-3.4 4.5z" />
        </svg>
      );
    case "arrow":
      return (
        <svg {...common}>
          <path d="M4 12h15m-6-6 6 6-6 6" />
        </svg>
      );
    case "check":
      return (
        <svg {...common}>
          <path d="m4.5 12.5 5 5 10-11" />
        </svg>
      );
    default:
      return null;
  }
}

function Star({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="#f5b301" aria-hidden>
      <path d="M12 2.5 14.9 8.6l6.6.9-4.8 4.6 1.2 6.6L12 17.5l-5.9 3.2 1.2-6.6L2.5 9.5l6.6-.9L12 2.5z" />
    </svg>
  );
}

function RoseMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden>
      <path d="M16 2c2.6 1.8 4 4.2 4 6.8 0 1.2-.4 2.3-1 3.2 2.3.3 4 2 4 4.2 0 3-3 5.3-7 5.3S9 19.2 9 16.2c0-2.2 1.7-3.9 4-4.2-.6-.9-1-2-1-3.2C12 6.2 13.4 3.8 16 2zm0 5.4c-.9.7-1.5 1.6-1.5 2.6 0 .9.5 1.7 1.5 2.1 1-.4 1.5-1.2 1.5-2.1 0-1-.6-1.9-1.5-2.6zm-3.4 8.4c-.9.4-1.6 1.2-1.6 2.2 0 1.6 1.6 2.7 3.4 2.7-1.2-.6-2-1.6-2-2.9 0-.7.1-1.4.2-2zm6.8 0c.1.6.2 1.3.2 2 0 1.3-.8 2.3-2 2.9 1.8 0 3.4-1.1 3.4-2.7 0-1-.7-1.8-1.6-2.2z" />
      <path d="M16 22.5c-.5 2.5-1.8 4.6-3.8 6 .8.3 1.7.5 2.6.5 2.7 0 5-1.6 5.8-4-.9.3-1.8.4-2.7.2.4-1 .6-1.9.5-2.7h-2.4z" opacity="0.75" />
    </svg>
  );
}

function SocialIcon({ name }: { name: string }) {
  if (name === "facebook")
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
        <path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.7c0-.9.3-1.6 1.6-1.6h1.7V4.2c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.4V14h2.7v8h3.4z" />
      </svg>
    );
  if (name === "instagram")
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
      </svg>
    );
  if (name === "youtube")
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
        <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15.2V8.8L15.5 12 10 15.2z" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
      <path d="M12 2a10 10 0 0 0-3.6 19.3c-.1-.8-.2-2 0-2.9l1.2-4.9s-.3-.6-.3-1.5c0-1.4.8-2.4 1.8-2.4.9 0 1.3.6 1.3 1.4 0 .9-.6 2.2-.9 3.4-.2 1 .5 1.9 1.5 1.9 1.9 0 3.3-2 3.3-4.8 0-2.5-1.8-4.3-4.4-4.3a4.6 4.6 0 0 0-4.8 4.6c0 .9.4 1.9.8 2.4.1.1.1.2.1.3l-.3 1.1c0 .2-.2.2-.4.1-1.2-.6-2-2.4-2-3.9 0-3.2 2.3-6.1 6.7-6.1 3.5 0 6.2 2.5 6.2 5.8 0 3.5-2.2 6.3-5.3 6.3-1 0-2-.5-2.3-1.2l-.6 2.4c-.2.9-.8 2-1.2 2.6A10 10 0 1 0 12 2z" />
    </svg>
  );
}

/* ---------- page ---------- */

export default function Home() {
  const [cartCount, setCartCount] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [email, setEmail] = useState("");
  const [subscribeMsg, setSubscribeMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const filteredProducts = PRODUCTS.filter((p) =>
    p.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  function addToCart(name: string) {
    setCartCount((c) => c + 1);
    setToast(`Added to cart — ${name}`);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2200);
  }

  function subscribe(e: React.FormEvent) {
    e.preventDefault();
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setSubscribeMsg({ ok: true, text: "Thank you for subscribing! Welcome to Rose Boutique." });
      setEmail("");
    } else {
      setSubscribeMsg({ ok: false, text: "Please enter a valid email address." });
    }
  }

  return (
    <div id="home" className="min-h-screen bg-white font-body text-neutral-900">
      {/* ---------- top strip ---------- */}
      <div className="bg-blush-light px-4 py-1.5 text-center text-[11px] font-medium tracking-wide text-maroon">
        <span className="inline-flex items-center gap-1.5">
          <Icon name="truck" className="h-4 w-4" />
          Free Shipping On Orders Over $50
        </span>
      </div>

      {/* ---------- header ---------- */}
      <header className="sticky top-0 z-50 bg-white shadow-[0_1px_8px_rgba(125,19,48,0.08)]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <a href="#home" className="flex items-center gap-2 text-maroon">
            <RoseMark className="h-8 w-8" />
            <span className="font-display text-[22px] font-bold leading-none tracking-tight">
              Rose
              <br className="sm:hidden" />
              <span className="sm:ml-1">Boutique</span>
            </span>
          </a>

          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              aria-label="Search"
              onClick={() => setSearchOpen((v) => !v)}
              className="rounded-full p-2 text-neutral-700 transition hover:bg-blush hover:text-maroon"
            >
              <Icon name="search" className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Account"
              className="hidden rounded-full p-2 text-neutral-700 transition hover:bg-blush hover:text-maroon sm:block"
            >
              <Icon name="user" className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Cart"
              className="relative rounded-full p-2 text-neutral-700 transition hover:bg-blush hover:text-maroon"
            >
              <Icon name="cart" className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-maroon text-[11px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((v) => !v)}
              className="rounded-full p-2 text-neutral-700 transition hover:bg-blush hover:text-maroon md:hidden"
            >
              <Icon name={menuOpen ? "close" : "menu"} className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* search row */}
        {searchOpen && (
          <div className="border-t border-blush px-4 py-2.5">
            <div className="mx-auto flex max-w-6xl items-center gap-2">
              <Icon name="search" className="h-5 w-5 shrink-0 text-maroon" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products…"
                className="w-full bg-transparent text-sm outline-none placeholder:text-neutral-400"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="text-xs font-medium text-maroon"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        )}

        {/* desktop nav */}
        <nav className="hidden border-t border-blush/70 md:block">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5">
            <ul className="flex items-center gap-6 text-sm font-medium">
              {NAV_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className={
                      l.active
                        ? "rounded-full bg-maroon px-4 py-1.5 text-white"
                        : "text-neutral-700 transition hover:text-maroon"
                    }
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#shop"
              className="inline-flex items-center gap-1.5 rounded-full bg-maroon px-4 py-1.5 text-sm font-semibold text-white transition hover:bg-maroon-dark"
            >
              Shop Now <Icon name="arrow" className="h-4 w-4" />
            </a>
          </div>
        </nav>

        {/* mobile menu */}
        {menuOpen && (
          <nav className="border-t border-blush px-4 py-3 md:hidden">
            <ul className="space-y-1 text-[15px] font-medium">
              {NAV_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className={
                      l.active
                        ? "block rounded-lg bg-maroon px-3 py-2 text-white"
                        : "block rounded-lg px-3 py-2 text-neutral-700 hover:bg-blush"
                    }
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#shop"
              onClick={() => setMenuOpen(false)}
              className="mt-3 flex items-center justify-center gap-1.5 rounded-full bg-maroon px-4 py-2.5 text-sm font-semibold text-white"
            >
              Shop Now <Icon name="arrow" className="h-4 w-4" />
            </a>
          </nav>
        )}
      </header>

      {/* ---------- hero ---------- */}
      <section className="bg-blush">
        <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 py-10 md:grid-cols-2 md:py-16">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.25em] text-maroon">
              FASHION • STYLE • YOU
            </p>
            <h1 className="mt-3 font-display text-[52px] font-bold leading-[1.02] text-neutral-900">
              Rose
              <br />
              Boutique
            </h1>
            <p className="mt-3 text-lg font-semibold text-neutral-900">
              Trendy Fashion, Timeless Style
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-neutral-600">
              Discover the latest collection of women&apos;s &amp; men&apos;s fashion at Rose
              Boutique.
            </p>
            <a
              href="#shop"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-maroon px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-maroon-dark"
            >
              Shop the Collection <Icon name="arrow" className="h-4 w-4" />
            </a>
          </div>
          <div className="mx-auto w-full max-w-[340px] md:max-w-[420px]">
            <div className="overflow-hidden rounded-t-[999px] rounded-b-3xl bg-blush-soft">
              <Image
                src="/images/hero_woman.jpg"
                alt="Woman wearing a maroon embroidered dress from Rose Boutique"
                width={240}
                height={300}
                priority
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- features strip ---------- */}
      <section className="border-b border-blush/70">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-blush/70 px-4 py-5 sm:divide-x md:grid-cols-4">
          {FEATURES.map((f) => (
            <div key={f.title} className="flex flex-col items-center gap-1 px-2 py-2 text-center">
              <Icon name={f.icon} className="h-6 w-6 text-maroon" />
              <p className="text-[13px] font-semibold leading-tight">{f.title}</p>
              <p className="text-[11px] leading-tight text-neutral-500">{f.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- categories ---------- */}
      <section id="categories" className="mx-auto max-w-6xl px-4 py-10">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-wider text-maroon">
            — Shop by Category —
          </p>
          <h2 className="mt-1 font-display text-[28px] font-bold">Explore Our Collection</h2>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {CATEGORIES.map((c) => (
            <a key={c.name} href="#shop" className="group overflow-hidden rounded-2xl">
              <div className="relative">
                <Image
                  src={c.img}
                  alt={`${c.name} collection`}
                  width={100}
                  height={68}
                  className="h-auto w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-maroon px-3 py-2 text-sm font-semibold text-white">
                  {c.name}
                  <Icon name="arrow" className="h-4 w-4" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ---------- limited time offer ---------- */}
      <section className="mx-auto max-w-6xl px-4 pb-10">
        <div className="flex items-center gap-4 overflow-hidden rounded-3xl bg-blush px-5 py-6 sm:px-8">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-maroon">Limited Time Offer</p>
            <p className="mt-1 font-display text-[20px] font-bold leading-tight sm:text-[30px]">
              Flat <span className="text-maroon">30% OFF</span>
            </p>
            <p className="text-sm text-neutral-600">On Selected Items</p>
            <a
              href="#shop"
              className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-maroon px-4 py-2 text-sm font-semibold text-white transition hover:bg-maroon-dark"
            >
              Shop Now <Icon name="arrow" className="h-4 w-4" />
            </a>
          </div>
          <div className="w-[42%] max-w-[260px] shrink-0 overflow-hidden rounded-2xl">
            <Image
              src="/images/offer_rack.jpg"
              alt="Rack of pink dresses on offer"
              width={150}
              height={130}
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* ---------- popular products ---------- */}
      <section id="shop" className="mx-auto max-w-6xl scroll-mt-28 px-4 pb-12">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-wider text-maroon">
            — Our Popular Products —
          </p>
          <h2 className="mt-1 font-display text-[28px] font-bold">Handpicked for your style</h2>
          {query.trim() && (
            <p className="mt-2 text-sm text-neutral-500">
              {filteredProducts.length > 0
                ? `Showing ${filteredProducts.length} result${filteredProducts.length > 1 ? "s" : ""} for “${query.trim()}”`
                : `No products found for “${query.trim()}”`}
            </p>
          )}
        </div>

        {filteredProducts.length === 0 ? (
          <p className="mt-8 text-center text-sm text-neutral-500">
            Try another search, for example “dress” or “polo”.
          </p>
        ) : (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            {filteredProducts.map((p) => (
              <article
                key={p.id}
                className="overflow-hidden rounded-2xl border border-blush/70 bg-white shadow-[0_2px_12px_rgba(125,19,48,0.06)]"
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-blush-light">
                  <Image
                    src={p.img}
                    alt={p.name}
                    width={p.w}
                    height={p.h}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex items-start justify-between gap-2 px-4 py-4">
                  <div>
                    <h3 className="text-sm font-semibold leading-snug">{p.name}</h3>
                    <p className="mt-1 text-sm">
                      <span className="font-bold text-maroon">${p.price.toFixed(2)}</span>{" "}
                      <span className="text-xs text-neutral-400 line-through">
                        ${p.oldPrice.toFixed(2)}
                      </span>
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label={`Add ${p.name} to cart`}
                    onClick={() => addToCart(p.name)}
                    className="shrink-0 rounded-full bg-maroon p-2.5 text-white transition hover:bg-maroon-dark active:scale-95"
                  >
                    <Icon name="cart" className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* ---------- newsletter ---------- */}
      <section className="bg-maroon-deep">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-4 py-10 text-center sm:flex-row sm:text-left md:py-12">
          <div className="hidden w-[70px] shrink-0 sm:block">
            <Image
              src="/images/rose_line.jpg"
              alt=""
              width={70}
              height={80}
              className="h-auto w-full opacity-90"
            />
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-[26px] font-bold text-white">Stay in Style</h2>
            <p className="mt-1 text-sm text-white/80">Get the Latest Updates</p>
            <p className="text-xs text-white/60">
              Subscribe to our newsletter for exclusive offers.
            </p>
          </div>
          <form onSubmit={subscribe} noValidate className="w-full max-w-md">
            <div className="flex overflow-hidden rounded-full bg-white p-1">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your Email Address"
                aria-label="Email address"
                className="w-full min-w-0 bg-transparent px-3 text-sm outline-none placeholder:text-neutral-400"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-maroon px-4 py-2 text-sm font-semibold text-white transition hover:bg-maroon-dark"
              >
                Subscribe
              </button>
            </div>
            {subscribeMsg && (
              <p
                className={`mt-2 flex items-center justify-center gap-1.5 text-xs sm:justify-start ${
                  subscribeMsg.ok ? "text-emerald-300" : "text-rose-300"
                }`}
              >
                {subscribeMsg.ok && <Icon name="check" className="h-4 w-4" />}
                {subscribeMsg.text}
              </p>
            )}
          </form>
        </div>
      </section>

      {/* ---------- why choose ---------- */}
      <section id="about" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-10">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-wider text-maroon">
            — Why Choose Rose Boutique? —
          </p>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {WHY_CHOOSE.map((w) => (
            <div key={w.title} className="flex flex-col items-center gap-2 px-2 py-3 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-blush text-maroon">
                <Icon name={w.icon} className="h-7 w-7" />
              </span>
              <p className="text-[13px] font-semibold leading-tight">
                {w.title}
                {w.sub && (
                  <>
                    <br />
                    {w.sub}
                  </>
                )}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- men's fashion ---------- */}
      <section id="men" className="mx-auto max-w-6xl scroll-mt-28 px-4 pb-10">
        <div className="grid items-center gap-6 overflow-hidden rounded-3xl bg-blush px-5 py-8 sm:grid-cols-2 sm:px-8">
          <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-2xl">
            <Image
              src="/images/mens_man.jpg"
              alt="Man wearing a black shirt from the men's collection"
              width={170}
              height={262}
              className="h-auto w-full object-cover"
            />
          </div>
          <div className="text-center sm:text-left">
            <p className="text-sm font-semibold text-maroon">Men&apos;s Fashion</p>
            <h2 className="mt-1 font-display text-[30px] font-bold leading-tight">
              Dress Better,
              <br />
              Feel Confident
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              Upgrade your style with our premium collection.
            </p>
            <a
              href="#shop"
              className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-maroon px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-maroon-dark"
            >
              Shop Men <Icon name="arrow" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ---------- testimonials ---------- */}
      <section className="mx-auto max-w-6xl px-4 pb-12">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-wider text-maroon">
            — What Our Customers Say —
          </p>
          <h2 className="mt-1 font-display text-[26px] font-bold">Real Stories. Real Happiness.</h2>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col items-center rounded-2xl border border-blush/70 bg-blush-light px-5 py-6 text-center"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-maroon font-display text-base font-bold text-white">
                {t.initials}
              </span>
              <blockquote className="mt-3 text-sm leading-relaxed text-neutral-700">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-3">
                <p className="text-sm font-semibold text-maroon">{t.name}</p>
                <span className="mt-1 flex justify-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} />
                  ))}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ---------- shop smart banner ---------- */}
      <section className="mx-auto max-w-6xl px-4 pb-12">
        <div className="flex items-center gap-4 overflow-hidden rounded-3xl bg-maroon px-5 py-7 text-white sm:px-8">
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-[26px] font-bold leading-tight">
              Shop Smart.
              <br />
              Shop Rose Boutique.
            </h2>
            <a
              href="#shop"
              className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-sm font-semibold text-maroon transition hover:bg-blush"
            >
              Shop Now <Icon name="arrow" className="h-4 w-4" />
            </a>
          </div>
          <div className="w-[38%] max-w-[240px] shrink-0 overflow-hidden rounded-2xl">
            <Image
              src="/images/bags.jpg"
              alt="Pink Rose Boutique shopping bags"
              width={145}
              height={115}
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* ---------- footer ---------- */}
      <footer id="contact" className="bg-footer text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <a href="#home" className="flex items-center gap-2 text-white">
              <RoseMark className="h-9 w-9 text-[#e8a0b4]" />
              <span className="font-display text-xl font-bold leading-none">
                Rose
                <br />
                Boutique
              </span>
            </a>
            <p className="mt-2 text-xs tracking-wide text-white/60">Fashion • Style • You</p>
          </div>
          <nav>
            <h3 className="text-sm font-semibold">Quick Links</h3>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              {["Home", "Shop", "About", "Contact", "FAQs"].map((l) => (
                <li key={l}>
                  <a href="#home" className="transition hover:text-white">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav>
            <h3 className="text-sm font-semibold">Customer Care</h3>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              {["Shipping Policy", "Return Policy", "Privacy Policy", "Terms & Conditions"].map(
                (l) => (
                  <li key={l}>
                    <a href="#home" className="transition hover:text-white">
                      {l}
                    </a>
                  </li>
                )
              )}
            </ul>
          </nav>
          <div>
            <h3 className="text-sm font-semibold">Follow Us</h3>
            <div className="mt-3 flex gap-2">
              {["facebook", "instagram", "youtube", "pinterest"].map((s) => (
                <a
                  key={s}
                  href="#home"
                  aria-label={s}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-maroon"
                >
                  <SocialIcon name={s} />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-1 px-4 py-4 text-center text-xs text-white/50 sm:flex-row sm:text-left">
            <p>© 2025 Rose Boutique. All rights reserved.</p>
            <p className="inline-flex items-center gap-1">
              Designed with
              <Icon name="heart" className="h-3.5 w-3.5 text-[#e8a0b4]" />
              for fashion lovers
            </p>
          </div>
        </div>
      </footer>

      {/* ---------- toast ---------- */}
      {toast && (
        <div className="fixed bottom-4 left-1/2 z-[60] w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 rounded-full bg-maroon px-4 py-3 text-center text-sm font-medium text-white shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
