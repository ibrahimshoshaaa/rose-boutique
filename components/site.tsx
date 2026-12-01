// Shared site chrome for every page except the homepage (which keeps its own
// inline header/footer so the live homepage is untouched). Same design system,
// same classes, same icons — only the links point at real pages.

"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import type { Product } from "@/lib/db";

/* ---------- inline SVG icons (same as the homepage) ---------- */

export function Icon({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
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
    case "trash":
      return (
        <svg {...common}>
          <path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m3 0-1 13a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L6 7" />
        </svg>
      );
    case "plus":
      return (
        <svg {...common}>
          <path d="M12 5v14M5 12h14" />
        </svg>
      );
    case "minus":
      return (
        <svg {...common}>
          <path d="M5 12h14" />
        </svg>
      );
    default:
      return null;
  }
}

export function Star({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="#f5b301" aria-hidden>
      <path d="M12 2.5 14.9 8.6l6.6.9-4.8 4.6 1.2 6.6L12 17.5l-5.9 3.2 1.2-6.6L2.5 9.5l6.6-.9L12 2.5z" />
    </svg>
  );
}

export function RoseMark({ className = "h-8 w-8" }: { className?: string }) {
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

/* ---------- header / footer ---------- */

const NAV = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Women", href: "/women" },
  { label: "Men", href: "/men" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader({ active }: { active: string }) {
  const { count } = useCart();
  const [searchOpen, setSearchOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-white shadow-[0_1px_8px_rgba(125,19,48,0.08)]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2.5 md:gap-4 md:px-4 md:py-3">
        <span className="inline-flex flex-1 items-center gap-1 text-[9px] font-medium tracking-wide text-maroon md:gap-1.5 md:text-[11px]">
          <Icon name="truck" className="h-4 w-4 shrink-0" />
          Free Shipping On Orders Over $50
        </span>
        <Link href="/" className="flex flex-1 items-center justify-center gap-2 text-maroon">
          <RoseMark className="h-6 w-6 md:h-8 md:w-8" />
          <span className="font-display text-[17px] font-bold leading-none tracking-tight md:text-[22px]">
            Rose
            <br />
            Boutique
          </span>
        </Link>
        <div className="flex flex-1 items-center justify-end gap-2">
          <button
            type="button"
            aria-label="Search"
            onClick={() => setSearchOpen((v) => !v)}
            className="rounded-full p-1.5 text-neutral-700 transition hover:bg-blush hover:text-maroon md:p-2"
          >
            <Icon name="search" className="h-4 w-4 md:h-5 md:w-5" />
          </button>
          <Link
            href="/admin"
            aria-label="Account"
            className="rounded-full p-1.5 text-neutral-700 transition hover:bg-blush hover:text-maroon md:p-2"
          >
            <Icon name="user" className="h-4 w-4 md:h-5 md:w-5" />
          </Link>
          <Link
            href="/cart"
            aria-label="Cart"
            className="relative rounded-full p-1.5 text-neutral-700 transition hover:bg-blush hover:text-maroon md:p-2"
          >
            <Icon name="cart" className="h-4 w-4 md:h-5 md:w-5" />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-maroon text-[11px] font-bold text-white">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>
      {searchOpen && (
        <div className="border-t border-blush px-3 py-2 md:px-4 md:py-2.5">
          <div className="mx-auto flex max-w-6xl items-center gap-2">
            <Icon name="search" className="h-5 w-5 shrink-0 text-maroon" />
            <form action="/shop" method="get" className="flex w-full items-center gap-2">
              <input
                autoFocus
                name="q"
                placeholder="Search products…"
                className="w-full bg-transparent text-xs outline-none placeholder:text-neutral-400 md:text-sm"
              />
              <button type="submit" className="shrink-0 text-xs font-medium text-maroon">
                Search
              </button>
            </form>
          </div>
        </div>
      )}
      <nav className="border-t border-blush/70">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2 md:px-4 md:py-2.5">
          <ul className="flex items-center gap-1.5 text-[10px] font-medium md:gap-6 md:text-sm">
            {NAV.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  className={
                    active === l.label
                      ? "rounded-full bg-maroon px-2 py-1 text-white md:px-4 md:py-1.5"
                      : "text-neutral-700 transition hover:text-maroon"
                  }
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1 rounded-full bg-maroon px-2 py-1 text-[10px] font-semibold text-white transition hover:bg-maroon-dark md:gap-1.5 md:px-4 md:py-1.5 md:text-sm"
          >
            Shop Now <Icon name="arrow" className="hidden h-4 w-4 md:inline" />
          </Link>
        </div>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-footer text-white">
      <div className="mx-auto grid max-w-6xl grid-cols-4 gap-4 px-3 py-8 md:gap-8 md:px-4 md:py-10">
        <div>
          <Link href="/" className="flex items-center gap-2 text-white">
            <RoseMark className="h-9 w-9 text-[#e8a0b4]" />
            <span className="font-display text-base font-bold leading-none md:text-xl">
              Rose
              <br />
              Boutique
            </span>
          </Link>
          <p className="mt-2 text-xs tracking-wide text-white/60">Fashion • Style • You</p>
        </div>
        <nav>
          <h3 className="text-xs font-semibold md:text-sm">Quick Links</h3>
          <ul className="mt-2 space-y-1.5 text-[11px] text-white/70 md:mt-3 md:space-y-2 md:text-sm">
            {[
              { label: "Home", href: "/" },
              { label: "Shop", href: "/shop" },
              { label: "About", href: "/about" },
              { label: "Contact", href: "/contact" },
              { label: "Track Order", href: "/track" },
            ].map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="transition hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav>
          <h3 className="text-xs font-semibold md:text-sm">Customer Care</h3>
          <ul className="mt-2 space-y-1.5 text-[11px] text-white/70 md:mt-3 md:space-y-2 md:text-sm">
            {[
              { label: "Shipping Policy", href: "/about" },
              { label: "Return Policy", href: "/about" },
              { label: "Privacy Policy", href: "/about" },
              { label: "Terms & Conditions", href: "/about" },
            ].map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="transition hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h3 className="text-xs font-semibold md:text-sm">Follow Us</h3>
          <div className="mt-2 flex flex-wrap gap-1.5 md:mt-3 md:gap-2">
            {["facebook", "instagram", "youtube", "pinterest"].map((s) => (
              <a
                key={s}
                href="/"
                aria-label={s}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-maroon md:h-9 md:w-9"
              >
                <SocialIcon name={s} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-row items-center justify-between gap-1 px-3 py-3 text-left text-[10px] text-white/50 md:px-4 md:py-4 md:text-xs">
          <p>© 2025 Rose Boutique. All rights reserved.</p>
          <p className="inline-flex items-center gap-1">
            Designed with
            <Icon name="heart" className="h-3.5 w-3.5 text-[#e8a0b4]" />
            for fashion lovers
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ---------- shared bits ---------- */

export function SectionHead({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="text-center">
      <p className="text-[10px] font-semibold tracking-wider text-maroon md:text-xs">— {eyebrow} —</p>
      <h2 className="mt-1 font-display text-[20px] font-bold md:text-[28px]">{title}</h2>
    </div>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const sizes = product.sizes.split(",").map((s) => s.trim()).filter(Boolean);
  return (
    <article className="group overflow-hidden rounded-2xl bg-white shadow-[0_2px_12px_rgba(125,19,48,0.06)]">
      <Link href={`/product/${product.slug}`} className="block overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          width={400}
          height={500}
          className="aspect-[4/5] h-auto w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </Link>
      <div className="flex items-start justify-between gap-1.5 px-2.5 py-3 md:gap-2 md:px-4 md:py-4">
        <div>
          <h3 className="text-[11px] font-semibold leading-snug md:text-sm">
            <Link href={`/product/${product.slug}`} className="transition hover:text-maroon">
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 text-[11px] md:text-sm">
            <span className="font-bold text-maroon">${product.price.toFixed(2)}</span>{" "}
            {product.oldPrice != null && (
              <span className="text-neutral-400 line-through">${product.oldPrice.toFixed(2)}</span>
            )}
          </p>
          {product.stock <= 0 && (
            <p className="mt-0.5 text-[10px] font-semibold text-red-600">Out of stock</p>
          )}
        </div>
        <button
          type="button"
          aria-label={`Add ${product.name} to cart`}
          disabled={product.stock <= 0}
          onClick={() => {
            add({
              productId: product.id,
              slug: product.slug,
              name: product.name,
              price: product.price,
              image: product.image,
              size: sizes[0],
            });
            setAdded(true);
            setTimeout(() => setAdded(false), 1200);
          }}
          className="shrink-0 rounded-full bg-maroon p-2 text-white transition hover:bg-maroon-dark active:scale-95 disabled:opacity-40 md:p-2.5"
        >
          <Icon name={added ? "check" : "cart"} className="h-4 w-4" />
        </button>
      </div>
    </article>
  );
}
