"use client";

import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";
import logoMachineries from "@/assets/logo-machineries.jpeg";

export function Footer() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  return (
    <footer id="contact" className="gradient-navy mt-24 text-primary-foreground">
      <div className="container mx-auto px-4 py-16 md:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src={logoMachineries}
                alt="Techstream Group logo"
                height={48}
                width={140}
                className="h-12 w-auto rounded-md bg-white/95 p-1 object-contain"
              />
              <div className="font-display text-xl font-bold">
                Techstream<span className="text-accent"> Group</span>
              </div>
            </div>
            <p className="mt-3 text-sm text-primary-foreground/70">
              Engineering excellence across chocolate processing and heavy industrial machinery.
            </p>
            <ul className="mt-5 space-y-3 text-sm text-primary-foreground/80">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>
                  Fortune Industrial Park, Kathwada, Daskroi
                  <br />
                  Ahmedabad – 382415, Gujarat, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                <a href="mailto:info@techstreamgroup.com" className="hover:text-accent">
                  info@techstreamgroup.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                <a href="tel:+919876543210" className="hover:text-accent">
                  +91 98765 43210
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-accent">
              Our Products
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link
                  href="/products#chocolate-equipment"
                  className="text-primary-foreground/80 hover:text-accent"
                >
                  Chocolate Equipment
                </Link>
              </li>
              <li>
                <Link
                  href="/products#industrial-machinery"
                  className="text-primary-foreground/80 hover:text-accent"
                >
                  Industrial Machinery
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-accent">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/" className="text-primary-foreground/80 hover:text-accent">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-primary-foreground/80 hover:text-accent">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-primary-foreground/80 hover:text-accent">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/why-us" className="text-primary-foreground/80 hover:text-accent">
                  Why Choose Us
                </Link>
              </li>
              <li>
                <Link href="/testimonials" className="text-primary-foreground/80 hover:text-accent">
                  Testimonials
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-accent">
              Contact Us
            </h4>
            {sent ? (
              <p className="mt-4 rounded-md bg-primary-foreground/10 p-3 text-sm">
                Thanks! We&apos;ll get back to you shortly.
              </p>
            ) : (
              <form
                className="mt-4 space-y-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
              >
                <input
                  required
                  placeholder="Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-md border border-primary-foreground/20 bg-primary-foreground/5 px-3 py-2 text-sm text-primary-foreground placeholder:text-primary-foreground/50 focus:border-accent focus:outline-none"
                />
                <input
                  required
                  type="email"
                  placeholder="Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-md border border-primary-foreground/20 bg-primary-foreground/5 px-3 py-2 text-sm text-primary-foreground placeholder:text-primary-foreground/50 focus:border-accent focus:outline-none"
                />
                <textarea
                  required
                  placeholder="Message"
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full rounded-md border border-primary-foreground/20 bg-primary-foreground/5 px-3 py-2 text-sm text-primary-foreground placeholder:text-primary-foreground/50 focus:border-accent focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full rounded-md bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
                >
                  Send
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-12 border-t border-primary-foreground/15 pt-6 text-center text-xs text-primary-foreground/60">
          © {new Date().getFullYear()} Techstream Group. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
