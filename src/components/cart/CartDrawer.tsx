import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { formatCurrency } from "../../utils/format";
import { CartItemRow } from "./CartItemRow";

export function CartDrawer() {
  const navigate = useNavigate();
  const { items, totals, isCartOpen, toggleCart, itemCount } = useCart();

  const summaryRows = useMemo(
    () => [
      { label: "Subtotal", value: totals.subtotal },
      { label: "Shipping", value: totals.shipping },
      { label: "Tax", value: totals.tax },
    ],
    [totals.shipping, totals.subtotal, totals.tax],
  );

  const handleCheckout = () => {
    toggleCart(false);
    navigate("/checkout");
  };

  return (
    <div
      className={`fixed inset-0 z-50 transition ${
        isCartOpen ? "pointer-events-auto" : "pointer-events-none"
      }`}
      aria-hidden={!isCartOpen}
    >
      <div
        className={`absolute inset-0 bg-black/50 transition-opacity duration-200 ${
          isCartOpen ? "opacity-100" : "opacity-0"
        }`}
        onClick={() => toggleCart(false)}
      />

      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-gold/30 bg-[#fffdfa] shadow-2xl transition-transform duration-300 ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
      >
        <div className="flex items-center justify-between border-b border-gold/30 px-6 py-5">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-garnet">
              Your Cart
            </p>
            <p className="text-xs text-garnet/60">{itemCount} item{itemCount === 1 ? "" : "s"}</p>
          </div>
          <button
            type="button"
            onClick={() => toggleCart(false)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-garnet/20 text-garnet transition hover:border-garnet"
            aria-label="Close cart"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center text-garnet/70">
              <p className="text-sm font-semibold">Your cart is empty.</p>
              <p className="mt-2 text-xs">
                Explore the collection to add championship memorabilia to your locker.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <CartItemRow key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-gold/30 bg-garnet/5 px-6 py-6">
          <div className="space-y-2 text-sm">
            {summaryRows.map((row) => (
              <div key={row.label} className="flex justify-between text-garnet/80">
                <span>{row.label}</span>
                <span>{formatCurrency(row.value)}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-gold/30 pt-4">
            <span className="text-sm font-semibold uppercase tracking-wide text-garnet">Total</span>
            <span className="text-lg font-semibold text-garnet">{formatCurrency(totals.total)}</span>
          </div>

          <div className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              className="rounded-full border border-gold/50 bg-garnet px-5 py-3 text-sm font-semibold uppercase tracking-wide text-gold transition hover:bg-garnet/90 focus-visible:outline-none focus-visible:shadow-focus disabled:cursor-not-allowed disabled:opacity-60"
              onClick={handleCheckout}
              disabled={!items.length}
            >
              Proceed to Checkout
            </button>
            <button
              type="button"
              className="rounded-full border border-garnet/30 bg-white px-5 py-3 text-sm font-semibold uppercase tracking-wide text-garnet transition hover:bg-garnet/5"
              onClick={() => toggleCart(false)}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
