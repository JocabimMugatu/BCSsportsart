import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../../context/CartContext";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Shop" },
  { to: "/#story", label: "Our Story" },
  { to: "/checkout", label: "Checkout" },
];

const baseNavLinkClasses =
  "px-3 py-2 text-sm font-medium transition-colors duration-150 hover:text-gold";

export function Header() {
  const { itemCount, toggleCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleToggleCart = () => {
    toggleCart();
  };

  const handleNavigate = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-gold/30 bg-[#faf8f3]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link to="/" className="flex items-center gap-3" onClick={handleNavigate}>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-garnet text-lg font-semibold text-gold shadow-md shadow-gold/30">
            B
          </span>
          <div className="flex flex-col leading-tight">
            <span className="font-heading text-lg uppercase tracking-[0.35em] text-garnet">
              BCS
            </span>
            <span className="text-xs font-medium text-garnet/70">Sports Art</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `${baseNavLinkClasses} ${isActive ? "text-garnet" : "text-garnet/70"}`
              }
              onClick={handleNavigate}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleToggleCart}
            className="relative flex items-center gap-2 rounded-full border border-garnet/20 bg-garnet text-sm font-semibold uppercase tracking-wide text-gold transition hover:border-gold hover:bg-garnet/90 focus-visible:outline-none focus-visible:shadow-focus"
          >
            <span className="px-4 py-2">Cart</span>
            <span className="mr-2 flex h-6 min-w-[1.5rem] items-center justify-center rounded-full bg-gold/20 px-2 text-xs text-gold">
              {itemCount}
            </span>
          </button>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-garnet/20 text-garnet transition hover:border-garnet md:hidden"
            onClick={() => setMobileMenuOpen((value) => !value)}
            aria-label="Toggle navigation menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <div
        className={`${
          mobileMenuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        } absolute inset-x-0 top-full z-30 origin-top border-b border-gold/30 bg-[#faf8f3] px-4 pb-6 shadow-lg transition-all duration-200 md:hidden`}
      >
        <nav className="flex flex-col gap-2 pt-4">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `${baseNavLinkClasses} rounded-md text-base ${
                  isActive ? "bg-garnet/10 text-garnet" : "text-garnet/80"
                }`
              }
              onClick={handleNavigate}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
