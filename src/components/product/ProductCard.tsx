import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import type { Product } from "../../types/product";
import { formatCurrency } from "../../utils/format";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-garnet/10 bg-white shadow-lg shadow-gold/10 transition hover:-translate-y-1 hover:shadow-gold/30">
      <Link to={`/products/${product.id}`} className="relative block overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="h-64 w-full object-cover transition duration-300 group-hover:scale-105"
          loading="lazy"
        />
        {product.limitedEdition && (
          <span className="absolute left-4 top-4 rounded-full bg-garnet px-4 py-1 text-xs font-semibold uppercase tracking-wide text-gold">
            Limited
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-6 px-6 pb-6 pt-5">
        <div>
          <h3 className="font-heading text-lg uppercase tracking-wide text-garnet">
            <Link to={`/products/${product.id}`}>{product.name}</Link>
          </h3>
          <p className="mt-2 text-sm text-garnet/70">{product.description}</p>
        </div>

        <div className="mt-auto flex items-center justify-between">
          <span className="text-base font-semibold text-garnet">
            {formatCurrency(product.price)}
          </span>
          <button
            type="button"
            className="rounded-full border border-gold/50 bg-garnet px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold transition hover:bg-garnet/90 focus-visible:outline-none focus-visible:shadow-focus"
            onClick={() => addItem(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}
