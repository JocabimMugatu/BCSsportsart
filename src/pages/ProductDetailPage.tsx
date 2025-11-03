import { Link, Navigate, useParams } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { products, getProductById } from "../data/products";
import { formatCurrency, formatDimension } from "../utils/format";

export function ProductDetailPage() {
  const { productId } = useParams<{ productId: string }>();
  const product = productId ? getProductById(productId) : undefined;
  const { addItem } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) {
    return <Navigate to="/products" replace />;
  }

  const productImages = product.images || [product.image];
  const relatedProducts = products.filter((item) => item.id !== product.id).slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-10 text-sm text-garnet/60">
        <span>Home</span>
        <span className="mx-2">›</span>
        <span>Shop</span>
        <span className="mx-2">›</span>
        <span className="text-garnet">{product.name}</span>
      </div>

      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div className="space-y-4">
          <div className="relative overflow-hidden rounded-[3rem] border border-garnet/20 bg-white shadow-xl shadow-gold/20">
            <img src={productImages[selectedImage]} alt={product.name} className="h-full w-full object-cover" />
            {product.limitedEdition && (
              <span className="absolute left-6 top-6 rounded-full bg-garnet px-5 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-gold">
                Limited Edition
              </span>
            )}
          </div>
          {productImages.length > 1 && (
            <div className="flex gap-4">
              {productImages.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedImage(idx)}
                  className={`relative h-20 w-20 overflow-hidden rounded-2xl border-2 transition ${
                    selectedImage === idx
                      ? "border-garnet shadow-lg"
                      : "border-garnet/20 hover:border-garnet/40"
                  }`}
                >
                  <img src={img} alt={`${product.name} view ${idx + 1}`} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div>
            <p className="font-heading text-sm uppercase tracking-[0.45em] text-garnet/60">
              BCS Sports Art
            </p>
            <h1 className="mt-3 font-heading text-3xl uppercase tracking-[0.2em] text-garnet">
              {product.name}
            </h1>
          </div>

          <p className="text-sm leading-relaxed text-garnet/80">{product.description}</p>

          <div className="rounded-3xl border border-garnet/10 bg-white p-6 shadow-lg shadow-gold/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-garnet/60">Price</p>
                <p className="text-2xl font-bold text-garnet">{formatCurrency(product.price)}</p>
                <p className="mt-1 text-xs text-garnet/60">FREE Shipping</p>
              </div>
              <button
                type="button"
                className="rounded-full border border-gold/50 bg-garnet px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold transition hover:bg-garnet/90 focus-visible:outline-none focus-visible:shadow-focus"
                onClick={() => addItem(product)}
              >
                Add to Cart
              </button>
            </div>
            <div className="mt-4 grid gap-4 text-xs text-garnet/70 md:grid-cols-2">
              <p>SKU: {product.sku}</p>
              {product.dimensions && <p>Dimensions: {formatDimension(product.dimensions)}</p>}
              {product.limitedEdition && <p>Edition: Limited collector's piece</p>}
            </div>
          </div>

          <div className="rounded-3xl border border-garnet/10 bg-[#faf8f3] p-6">
            <h2 className="font-heading text-sm uppercase tracking-[0.35em] text-garnet">Product Details</h2>
            <ul className="mt-3 space-y-3 text-sm text-garnet/70">
              <li>• Handcrafted with precision laser engraving</li>
              <li>• Quality materials including hardwoods and ceramic</li>
              <li>• Made with pride for Seminole fans</li>
              <li>• FREE shipping on all orders</li>
            </ul>
          </div>
        </div>
      </div>

      <section className="mt-16 space-y-6">
        <h2 className="font-heading text-2xl uppercase tracking-[0.2em] text-garnet">
          You May Also Like
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {relatedProducts.map((related) => (
            <div key={related.id} className="rounded-3xl border border-garnet/10 bg-white p-4 shadow-lg shadow-gold/10">
              <img
                src={related.image}
                alt={related.name}
                className="h-40 w-full rounded-2xl object-cover"
              />
              <div className="mt-4 space-y-2 text-sm">
                <p className="font-semibold text-garnet">{related.name}</p>
                <p className="text-garnet/70">{formatCurrency(related.price)}</p>
              </div>
              <Link
                to={`/products/${related.id}`}
                className="mt-4 inline-flex items-center text-xs font-semibold uppercase tracking-[0.35em] text-garnet transition hover:text-garnet/80"
              >
                View Details →
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
