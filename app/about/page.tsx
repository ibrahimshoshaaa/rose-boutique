import Image from "next/image";
import Link from "next/link";
import { Icon, RoseMark, SectionHead, SiteFooter, SiteHeader, Star } from "@/components/site";

export const metadata = {
  title: "About — Rose Boutique",
  description: "Our story: trendy fashion, timeless style, made for everyone.",
};

const FEATURES = [
  {
    icon: "truck",
    title: "Free Shipping",
    text: "Free shipping on all orders over $50, delivered to your door.",
  },
  {
    icon: "shield",
    title: "Secure Payment",
    text: "Your payment is safe with us — cash on delivery available.",
  },
  {
    icon: "headset",
    title: "24/7 Support",
    text: "Our team is here to help you any time, any day.",
  },
  {
    icon: "gift",
    title: "Easy Returns",
    text: "Changed your mind? Easy returns within 14 days.",
  },
];

const WHY = [
  { icon: "hanger", title: "Trendy Collections", text: "New styles every season, picked with care." },
  { icon: "diamond", title: "Premium Quality", text: "Fabrics and finishes that last wash after wash." },
  { icon: "tag", title: "Affordable Prices", text: "Fashion that looks expensive, priced for everyone." },
  { icon: "heart", title: "Made For You", text: "Sizes and styles for every body, every day." },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white font-body">
      <SiteHeader active="About" />
      <main className="mx-auto max-w-6xl px-3 py-6 md:px-4 md:py-10">
        <SectionHead eyebrow="About Us" title="Our Story" />
        <div className="mt-6 grid items-center gap-6 md:mt-10 md:grid-cols-2 md:gap-10">
          <div className="overflow-hidden rounded-2xl">
            <Image
              src="/images/hero_woman.jpg"
              alt="Rose Boutique fashion"
              width={900}
              height={1100}
              className="aspect-[4/5] h-auto w-full object-cover"
            />
          </div>
          <div>
            <div className="flex items-center gap-2 text-maroon">
              <RoseMark className="h-8 w-8" />
              <span className="font-display text-xl font-bold">Rose Boutique</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-neutral-600 md:text-base">
              Rose Boutique started with a simple idea: beautiful fashion should be
              easy to find, easy to afford, and made for everyone. From embroidered
              dresses to everyday essentials, every piece in our collection is chosen
              with care — so you can look your best without thinking twice.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600 md:text-base">
              We believe style is personal. That is why we bring you new collections
              every season, honest prices, and a shopping experience that feels as
              good as the clothes do.
            </p>
            <div className="mt-5 flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} />
              ))}
              <span className="ml-2 text-xs font-medium text-neutral-500 md:text-sm">
                Loved by thousands of happy customers
              </span>
            </div>
            <Link
              href="/shop"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-maroon px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-maroon-dark"
            >
              Shop The Collection <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-10 md:mt-16">
          <SectionHead eyebrow="Why Choose Us" title="Shopping Made Simple" />
          <div className="mt-6 grid grid-cols-2 gap-3 md:mt-8 md:grid-cols-4 md:gap-6">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl bg-blush-light p-4 text-center md:p-6"
              >
                <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-white text-maroon shadow-sm md:h-14 md:w-14">
                  <Icon name={f.icon} className="h-5 w-5 md:h-6 md:w-6" />
                </span>
                <h3 className="mt-3 text-xs font-bold md:text-sm">{f.title}</h3>
                <p className="mt-1 text-[11px] leading-relaxed text-neutral-500 md:text-xs">{f.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 md:mt-16">
          <SectionHead eyebrow="What We Stand For" title="Fashion For Everyone" />
          <div className="mt-6 grid grid-cols-2 gap-3 md:mt-8 md:grid-cols-4 md:gap-6">
            {WHY.map((w) => (
              <div
                key={w.title}
                className="rounded-2xl border border-blush p-4 text-center md:p-6"
              >
                <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-blush text-maroon md:h-14 md:w-14">
                  <Icon name={w.icon} className="h-5 w-5 md:h-6 md:w-6" />
                </span>
                <h3 className="mt-3 text-xs font-bold md:text-sm">{w.title}</h3>
                <p className="mt-1 text-[11px] leading-relaxed text-neutral-500 md:text-xs">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
