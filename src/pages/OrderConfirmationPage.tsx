import { Link, Navigate, useLocation } from "react-router-dom";
import type { ContactInformation, ShippingInformation } from "../types/checkout";
import type { CartItem, CartTotals } from "../types/cart";
import { formatCurrency } from "../utils/format";

interface OrderConfirmationState {
  orderNumber: string;
  contact: ContactInformation;
  shipping: ShippingInformation;
  items: CartItem[];
  totals: CartTotals;
  simulated?: boolean;
}

export function OrderConfirmationPage() {
  const location = useLocation();
  const order = location.state as OrderConfirmationState | undefined;

  if (!order) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <div className="rounded-[3rem] border border-gold/40 bg-white p-10 text-garnet shadow-xl shadow-gold/20">
        <p className="font-heading text-sm uppercase tracking-[0.45em] text-garnet/60">
          Order Confirmed
        </p>
        <h1 className="mt-3 font-heading text-3xl uppercase tracking-[0.2em]">Thank You, {order.contact.firstName}!</h1>
        <p className="mt-3 text-sm text-garnet/70">
          {order.simulated
            ? "Your order details have been captured in test mode. Configure Stripe to begin processing live payments."
            : "Your order has been received. A confirmation email with tracking updates will arrive shortly."}
        </p>
        <div className="mt-6 rounded-3xl border border-garnet/10 bg-[#faf8f3] p-6 text-sm">
          <div className="flex flex-wrap justify-between gap-3">
            <p>
              <span className="text-garnet/60">Order #</span>
              <span className="ml-2 font-semibold text-garnet">{order.orderNumber}</span>
            </p>
            <p>
              <span className="text-garnet/60">Confirmation sent to</span>
              <span className="ml-2 font-semibold text-garnet">{order.contact.email}</span>
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-garnet/10 bg-white/80 p-6">
            <h2 className="font-heading text-sm uppercase tracking-[0.35em] text-garnet">Shipping</h2>
            <div className="mt-4 text-sm text-garnet/70">
              <p>
                {order.shipping.addressLine1}
                {order.shipping.addressLine2 ? `, ${order.shipping.addressLine2}` : ""}
              </p>
              <p>
                {order.shipping.city}, {order.shipping.state} {order.shipping.postalCode}
              </p>
              <p>{order.shipping.country}</p>
              <p className="mt-2">Phone: {order.contact.phone}</p>
            </div>
          </div>

          <div className="rounded-3xl border border-garnet/10 bg-white/80 p-6">
            <h2 className="font-heading text-sm uppercase tracking-[0.35em] text-garnet">Totals</h2>
            <dl className="mt-4 space-y-2 text-sm text-garnet/80">
              <div className="flex justify-between">
                <dt>Subtotal</dt>
                <dd>{formatCurrency(order.totals.subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Shipping</dt>
                <dd>{formatCurrency(order.totals.shipping)}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Tax</dt>
                <dd>{formatCurrency(order.totals.tax)}</dd>
              </div>
              <div className="flex justify-between border-t border-garnet/10 pt-3 text-sm font-semibold text-garnet">
                <dt>Total</dt>
                <dd>{formatCurrency(order.totals.total)}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-8 rounded-3xl border border-garnet/10 bg-[#faf8f3] p-6">
          <h2 className="font-heading text-sm uppercase tracking-[0.35em] text-garnet">Items</h2>
          <ul className="mt-4 space-y-4 text-sm text-garnet/80">
            {order.items.map((item) => (
              <li key={item.id} className="flex flex-wrap justify-between gap-3">
                <span className="font-medium text-garnet">{item.name}</span>
                <span>Qty {item.quantity}</span>
                <span>{formatCurrency(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            to="/products"
            className="rounded-full border border-garnet px-6 py-3 text-xs font-semibold uppercase tracking-[0.35em] text-garnet transition hover:bg-garnet hover:text-gold"
          >
            Continue Shopping
          </Link>
          <a
            href="mailto:hello@bcssportsart.com"
            className="rounded-full border border-garnet/40 px-6 py-3 text-xs font-semibold uppercase tracking-[0.35em] text-garnet transition hover:bg-garnet/10"
          >
            Need Assistance?
          </a>
        </div>
      </div>
    </div>
  );
}
