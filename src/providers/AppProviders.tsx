import { BrowserRouter } from "react-router-dom";
import type { ReactNode } from "react";
import { CartProvider } from "../context/CartContext";
import { StripeElementsProvider } from "./StripeElementsProvider";

interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <BrowserRouter>
      <CartProvider>
        <StripeElementsProvider>{children}</StripeElementsProvider>
      </CartProvider>
    </BrowserRouter>
  );
}
