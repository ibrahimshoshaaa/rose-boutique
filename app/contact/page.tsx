"use client";

import { useState } from "react";
import { Icon, SectionHead, SiteFooter, SiteHeader } from "@/components/site";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  return (
    <div className="min-h-screen bg-white font-body">
      <SiteHeader active="Contact" />
      <main className="mx-auto max-w-6xl px-3 py-6 md:px-4 md:py-10">
        <SectionHead eyebrow="Get In Touch" title="Contact Us" />
        <p className="mx-auto mt-3 max-w-md text-center text-xs leading-relaxed text-neutral-500 md:text-sm">
          Questions about an order, a product, or sizing? Send us a message and we
          will get back to you as soon as possible.
        </p>

        <div className="mt-8 grid gap-6 md:mt-10 md:grid-cols-5">
          <div className="space-y-3 md:col-span-2">
            {[
              { icon: "headset", title: "Customer Support", text: "Available 7 days a week, 9am – 9pm" },
              { icon: "user", title: "Email", text: "hello@roseboutique.com" },
              { icon: "truck", title: "Shipping", text: "Free shipping on orders over $50" },
            ].map((c) => (
              <div key={c.title} className="flex items-start gap-3 rounded-2xl bg-blush-light p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-maroon shadow-sm">
                  <Icon name={c.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-xs font-bold md:text-sm">{c.title}</h3>
                  <p className="mt-0.5 text-[11px] text-neutral-500 md:text-xs">{c.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-blush p-4 md:col-span-3 md:p-6">
            {sent ? (
              <div className="py-10 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blush text-maroon">
                  <Icon name="check" className="h-7 w-7" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold">Message sent!</h3>
                <p className="mx-auto mt-2 max-w-xs text-xs leading-relaxed text-neutral-500 md:text-sm">
                  Thanks{ name ? `, ${name}` : ""}! We received your message and will reply
                  to {email || "your email"} soon.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setName("");
                    setEmail("");
                    setMessage("");
                  }}
                  className="mt-5 rounded-full bg-maroon px-5 py-2 text-xs font-semibold text-white transition hover:bg-maroon-dark md:text-sm"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-3"
              >
                <div>
                  <label htmlFor="contact-name" className="text-xs font-semibold text-neutral-700">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Smith"
                    className="mt-1 w-full rounded-xl border border-blush bg-blush-light px-4 py-2.5 text-sm outline-none placeholder:text-neutral-400 focus:border-maroon"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="text-xs font-semibold text-neutral-700">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jane@email.com"
                    className="mt-1 w-full rounded-xl border border-blush bg-blush-light px-4 py-2.5 text-sm outline-none placeholder:text-neutral-400 focus:border-maroon"
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className="text-xs font-semibold text-neutral-700">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Hi, I have a question about…"
                    className="mt-1 w-full resize-none rounded-xl border border-blush bg-blush-light px-4 py-2.5 text-sm outline-none placeholder:text-neutral-400 focus:border-maroon"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-maroon py-3 text-sm font-semibold text-white transition hover:bg-maroon-dark"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
