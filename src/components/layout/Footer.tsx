import { Link } from "react-router-dom";

const footerLinks = [
  { label: "Shop", to: "/products" },
  { label: "Checkout", to: "/checkout" },
  { label: "Order Policies", to: "/#policies" },
];

export function Footer() {
  return (
    <footer className="border-t border-gold/40 bg-garnet text-gold">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-12 sm:flex-row sm:items-start sm:justify-between sm:px-6">
        <div className="max-w-sm space-y-3">
          <p className="font-heading text-xl uppercase tracking-[0.35em]">BCS Sports Art</p>
          <p className="text-sm leading-relaxed text-gold/80">
            Handcrafted FSU memorabilia featuring legendary plays and inspirational art. Show your Seminole pride with unique, quality pieces.
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold/70">
            Explore
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {footerLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="transition-colors duration-150 hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2 text-sm text-gold/80">
          <p className="font-semibold uppercase tracking-[0.25em]">Contact</p>
          <p>Questions? Email us at</p>
          <a
            href="mailto:hello@bcssportsart.com"
            className="font-medium text-gold transition-colors hover:text-white"
          >
            hello@bcssportsart.com
          </a>
          <p className="pt-2 text-xs text-gold/60">
            © {new Date().getFullYear()} BCS Sports Art. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
