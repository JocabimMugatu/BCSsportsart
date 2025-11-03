import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { ReactNode } from "react";
import { getProductById } from "../data/products";
import { useLocalStorage } from "../hooks/useLocalStorage";
import type { CartContextValue, CartEntry, CartItem } from "../types/cart";
import type { Product } from "../types/product";

const STORAGE_KEY = "bcs-sports-art-cart-v1";
const SHIPPING_FLAT_RATE = 14.95;
const SALES_TAX_RATE = 0.07;

const CartContext = createContext<CartContextValue | undefined>(undefined);

function calculateTotals(items: CartItem[]) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = items.length > 0 ? SHIPPING_FLAT_RATE : 0;
  const tax = subtotal * SALES_TAX_RATE;
  const total = subtotal + shipping + tax;

  return {
    subtotal,
    shipping,
    tax,
    total,
  };
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useLocalStorage<CartEntry[]>(STORAGE_KEY, []);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    if (!entries.length) {
      return;
    }

    const filteredEntries = entries.filter((entry) => getProductById(entry.productId));

    if (filteredEntries.length !== entries.length) {
      setEntries(filteredEntries);
    }
  }, [entries, setEntries]);

  const items = useMemo(() => {
    return entries
      .map((entry) => {
        const product = getProductById(entry.productId);
        if (!product) {
          return undefined;
        }

        return {
          ...product,
          quantity: entry.quantity,
        } satisfies CartItem;
      })
      .filter(Boolean) as CartItem[];
  }, [entries]);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const totals = useMemo(() => calculateTotals(items), [items]);

  const addItem = useCallback(
    (product: Product, quantity = 1) => {
      if (quantity <= 0) {
        return;
      }

      setEntries((prevEntries) => {
        const existing = prevEntries.find((entry) => entry.productId === product.id);
        if (existing) {
          return prevEntries.map((entry) =>
            entry.productId === product.id
              ? { ...entry, quantity: entry.quantity + quantity }
              : entry,
          );
        }

        return [...prevEntries, { productId: product.id, quantity }];
      });
      setIsCartOpen(true);
    },
    [setEntries],
  );

  const removeItem = useCallback(
    (productId: string) => {
      setEntries((prevEntries) => prevEntries.filter((entry) => entry.productId !== productId));
    },
    [setEntries],
  );

  const updateItemQuantity = useCallback(
    (productId: string, quantity: number) => {
      if (quantity <= 0) {
        removeItem(productId);
        return;
      }

      setEntries((prevEntries) =>
        prevEntries.map((entry) =>
          entry.productId === productId ? { ...entry, quantity } : entry,
        ),
      );
    },
    [removeItem, setEntries],
  );

  const clearCart = useCallback(() => {
    setEntries([]);
  }, [setEntries]);

  const toggleCart = useCallback((open?: boolean) => {
    setIsCartOpen((current) => (open === undefined ? !current : open));
  }, []);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      entries,
      itemCount,
      totals,
      isCartOpen,
      addItem,
      removeItem,
      updateItemQuantity,
      clearCart,
      toggleCart,
    }),
    [items, entries, itemCount, totals, isCartOpen, addItem, removeItem, updateItemQuantity, clearCart, toggleCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }

  return context;
}
