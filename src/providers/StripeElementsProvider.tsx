import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import type { ReactNode } from "react";

const publishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;
const stripePromise = publishableKey ? loadStripe(publishableKey) : null;

interface StripeElementsProviderProps {
  children: ReactNode;
}

export function StripeElementsProvider({ children }: StripeElementsProviderProps) {
  if (!stripePromise) {
    return <>{children}</>;
  }

  return (
    <Elements
      stripe={stripePromise}
      options={{
        appearance: {
          theme: "flat",
          variables: {
            colorPrimary: "#782F40",
            colorBackground: "#fffdfa",
            colorText: "#2d1a1e",
            borderRadius: "16px",
          },
        },
      }}
    >
      {children}
    </Elements>
  );
}
