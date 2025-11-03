import type { Product } from "./product";

export interface CartEntry {
  productId: string;
  quantity: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface CartTotals {
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
}

export interface CartContextValue {
  items: CartItem[];
  entries: CartEntry[];
  itemCount: number;
  totals: CartTotals;
  isCartOpen: boolean;
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateItemQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: (open?: boolean) => void;
}
