import { useMemo, useState } from "react";
import { ProductGrid } from "../components/product/ProductGrid";
import { products } from "../data/products";

const FILTERS = [
  { id: "all", label: "All Products" },
  { id: "featured", label: "Featured" },
  { id: "limited", label: "Limited Edition" },
];

export function CatalogPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesFilter =
        activeFilter === "all" ||
        (activeFilter === "featured" && product.featured) ||
        (activeFilter === "limited" && product.limitedEdition);

      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchTerm]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-heading text-sm uppercase tracking-[0.45em] text-garnet/60">
            The Full Collection
          </p>
          <h1 className="mt-3 font-heading text-3xl uppercase tracking-[0.2em] text-garnet">
            Handcrafted FSU Memorabilia
          </h1>
          <p className="mt-2 max-w-xl text-sm text-garnet/70">
            Browse 16 unique pieces celebrating Florida State's legendary moments. Each item is handcrafted with precision and pride for Seminole fans everywhere.
          </p>
        </div>
        <div className="w-full max-w-sm">
          <label htmlFor="search" className="sr-only">
            Search products
          </label>
          <div className="flex items-center gap-2 rounded-full border border-garnet/20 bg-white px-4 py-2 shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-garnet/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="m21 21-4.35-4.35M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z" />
            </svg>
            <input
              id="search"
              type="search"
              placeholder="Search products"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              className="w-full border-none bg-transparent text-sm text-garnet placeholder:text-garnet/40 focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        {FILTERS.map((filter) => (
          <button
            key={filter.id}
            type="button"
            onClick={() => setActiveFilter(filter.id)}
            className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] transition ${
              activeFilter === filter.id
                ? "border-garnet bg-garnet text-gold shadow shadow-gold/30"
                : "border-garnet/20 bg-white text-garnet hover:bg-garnet/10"
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="mt-12">
        {filteredProducts.length > 0 ? (
          <ProductGrid products={filteredProducts} />
        ) : (
          <div className="rounded-3xl border border-garnet/10 bg-white p-10 text-center text-sm text-garnet/70 shadow-lg shadow-gold/10">
            No products match your search just yet. Try adjusting your filters.
          </div>
        )}
      </div>
    </div>
  );
}
