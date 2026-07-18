import Link from "next/link";
import { GraduationCap, Globe, Mail, Send, Share2 } from "lucide-react";

const footerLinks = {
  Explore: [
    { label: "All Courses", href: "#courses" },
    { label: "Categories", href: "#categories" },
    { label: "Instructors", href: "#instructors" },
    { label: "Pricing", href: "#pricing" },
  ],
  Company: [
    { label: "About Us", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Contact", href: "#" },
  ],
  Support: [
    { label: "Help Center", href: "#faq" },
    { label: "Terms of Service", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Refund Policy", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="relative border-t border-glass-border">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-500/60 to-transparent" />
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <Link href="#" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500">
                <GraduationCap className="h-5 w-5 text-white" />
              </span>
              <span className="font-heading text-lg font-semibold text-text-primary">
                Dreamersden Academy
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-text-secondary">
              Master in-demand skills with expert-led courses in tech, design, and
              business. Learn without limits.
            </p>
            <div className="mt-5 flex gap-3">
              {[Globe, Mail, Send, Share2].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="glass glass-hover flex h-9 w-9 items-center justify-center rounded-full text-text-secondary hover:text-accent-400"
                  aria-label="Social link"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-heading text-sm font-semibold text-text-primary">
                {title}
              </h4>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-secondary transition-colors hover:text-accent-400"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-glass-border pt-8 text-sm text-text-muted md:flex-row">
          <p>&copy; {new Date().getFullYear()} Dreamersden Academy. All rights reserved.</p>
          <p>Built for learners who dream big.</p>
        </div>
      </div>
    </footer>
  );
}
