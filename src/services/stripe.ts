import type { ContactInformation, ShippingInformation } from "../types/checkout";
import type { CartItem } from "../types/cart";

export interface CreatePaymentIntentPayload {
  amount: number;
  currency: string;
  items: Array<{ id: string; quantity: number; price: number }>;
  contact: ContactInformation;
  shipping: ShippingInformation;
  metadata?: Record<string, string>;
}

export interface PaymentIntentResponse {
  clientSecret: string | null;
  errorMessage?: string;
}

export async function createPaymentIntent(
  items: CartItem[],
  contact: ContactInformation,
  shipping: ShippingInformation,
): Promise<PaymentIntentResponse> {
  const endpoint = import.meta.env.VITE_STRIPE_PAYMENT_INTENT_URL;

  if (!endpoint) {
    console.warn(
      "VITE_STRIPE_PAYMENT_INTENT_URL env variable is not set. Falling back to simulated payment flow.",
    );
    return { clientSecret: null };
  }

  const payload: CreatePaymentIntentPayload = {
    amount: Math.round(
      items.reduce((sum, item) => sum + item.price * item.quantity, 0) * 100,
    ),
    currency: "usd",
    items: items.map((item) => ({
      id: item.id,
      quantity: item.quantity,
      price: item.price,
    })),
    contact,
    shipping,
    metadata: {
      customer_email: contact.email,
      order_source: "bcs-sports-art",
    },
  };

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const message = `Stripe API responded with ${response.status}`;
    console.error(message);
    return { clientSecret: null, errorMessage: message };
  }

  const data = (await response.json()) as { clientSecret?: string };

  return { clientSecret: data.clientSecret ?? null };
}
