import Link from "next/link";
import { Instagram } from "lucide-react";

const footerLinks = [
  { label: "About", href: "/about" },
  { label: "Coaching", href: "/coaching" },
  { label: "Contact", href: "/contact" },
  { label: "Dashboard", href: "/dashboard" },
];

export default function Footer() {
  return (
    <footer className="bg-bg-secondary border-t border-border">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-6 bg-accent" />
              <span className="font-display text-2xl tracking-[0.15em]">CALVARY</span>
            </div>
            <p className="text-text-muted text-sm leading-relaxed max-w-xs">
              Online coaching for endurance running, strength training, and Hyrox.
              Train with purpose. Live with strength.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-text-dim mb-5">Navigate</p>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-muted hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-text-dim mb-5">Follow Along</p>
            <a
              href="https://instagram.com/colebesterfield"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-sm text-text-muted hover:text-accent transition-colors duration-200 group"
            >
              <Instagram size={18} className="group-hover:scale-110 transition-transform duration-200" />
              @colebesterfield
            </a>
            <p className="mt-6 text-sm text-text-muted">
              Ready to start?{" "}
              <Link href="/contact" className="text-accent hover:text-accent-hover font-semibold">
                Apply for coaching →
              </Link>
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-text-dim">
            © {new Date().getFullYear()} Calvary Coaching. All rights reserved.
          </p>
          <p className="text-xs text-text-dim">
            Built for athletes who don&apos;t settle.
          </p>
        </div>
      </div>
    </footer>
  );
}
