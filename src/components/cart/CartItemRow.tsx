import { useEffect, useState } from "react";
import { useCart } from "../../context/CartContext";
import type { CartItem } from "../../types/cart";
import { formatCurrency } from "../../utils/format";

interface CartItemRowProps {
  item: CartItem;
}

export function CartItemRow({ item }: CartItemRowProps) {
  const { updateItemQuantity, removeItem } = useCart();
  const [pendingQuantity, setPendingQuantity] = useState(String(item.quantity));

  useEffect(() => {
    setPendingQuantity(String(item.quantity));
  }, [item.quantity]);

  const handleBlur = () => {
    const parsed = Number(pendingQuantity);
    if (!Number.isFinite(parsed) || parsed < 1) {
      setPendingQuantity(String(item.quantity));
      return;
    }
    updateItemQuantity(item.id, Math.floor(parsed));
  };

  const handleChange = (value: number) => {
    const next = Math.max(1, value);
    setPendingQuantity(String(next));
    updateItemQuantity(item.id, next);
  };

  return (
    <div className="flex gap-4 rounded-lg border border-garnet/10 bg-white/80 p-4 shadow-sm">
      <img
        src={item.image}
        alt={item.name}
        className="h-20 w-20 flex-shrink-0 rounded-md object-cover shadow-inner"
        loading="lazy"
      />

      <div className="flex flex-1 flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-3">
            <p className="text-sm font-semibold text-garnet">{item.name}</p>
            <button
              type="button"
              className="text-xs uppercase tracking-wide text-garnet/60 transition hover:text-garnet"
              onClick={() => removeItem(item.id)}
            >
              Remove
            </button>
          </div>
          <p className="mt-1 text-xs text-garnet/60">SKU: {item.sku}</p>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-2 rounded-full border border-garnet/20 bg-[#faf8f3] px-3 py-1">
            <button
              type="button"
              onClick={() => handleChange(item.quantity - 1)}
              className="flex h-6 w-6 items-center justify-center rounded-full text-garnet transition hover:bg-garnet/10"
              aria-label={`Decrease quantity of ${item.name}`}
            >
              −
            </button>
            <input
              type="number"
              min={1}
              value={pendingQuantity}
              onBlur={handleBlur}
              onChange={(event) => setPendingQuantity(event.target.value)}
              className="h-7 w-12 appearance-none border-none bg-transparent text-center text-sm text-garnet focus:outline-none"
            />
            <button
              type="button"
              onClick={() => handleChange(item.quantity + 1)}
              className="flex h-6 w-6 items-center justify-center rounded-full text-garnet transition hover:bg-garnet/10"
              aria-label={`Increase quantity of ${item.name}`}
            >
              +
            </button>
          </div>
          <span className="text-sm font-semibold text-garnet">
            {formatCurrency(item.price * item.quantity)}
          </span>
        </div>
      </div>
    </div>
  );
}
