import { Link } from "react-router-dom";
import { ProductGrid } from "../components/product/ProductGrid";
import { products } from "../data/products";

const featuredProducts = products.filter((product) => product.featured).slice(0, 3);

const highlights = [
  {
    title: "Authentic Memorabilia",
    description: "Officially licensed, hand-signed pieces sourced directly from Bryan Stork's personal championship archive.",
  },
  {
    title: "Premium Craftsmanship",
    description: "Gallery-grade materials, archival inks, and bespoke framing to meet collector expectations.",
  },
  {
    title: "Limited Editions",
    description: "Numbered runs with certificates of authenticity and personal inscriptions available upon request.",
  },
];

export function HomePage() {
  return (
    <div className="space-y-24 pb-24">
      <section className="relative overflow-hidden bg-gradient-to-br from-garnet to-garnet-dark text-gold">
        <div className="absolute inset-0 opacity-20" aria-hidden>
          <img
            src="/images/placeholders/product-placeholder.svg"
            alt=""
            className="h-full w-full object-cover mix-blend-soft-light"
          />
        </div>
        <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-4 py-24 sm:px-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-6">
            <p className="font-heading text-sm uppercase tracking-[0.5em] text-gold/70">Bryan Stork Collection</p>
            <h1 className="font-heading text-4xl uppercase tracking-[0.3em] sm:text-5xl">
              Championship Legacy, Curated for Collectors
            </h1>
            <p className="text-base text-gold/80 sm:text-lg">
              Elevate your space with hand-crafted art and memorabilia celebrating Florida State's 2013 national title run. Each piece is designed and authenticated by Bryan Stork, the championship center who lived every snap.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                to="/products"
                className="rounded-full bg-gold px-6 py-3 text-sm font-semibold uppercase tracking-[0.35em] text-garnet transition hover:bg-gold/90" 
              >
                Shop the Collection
              </Link>
              <Link
                to="/checkout"
                className="rounded-full border border-gold/60 px-6 py-3 text-sm font-semibold uppercase tracking-[0.35em] text-gold transition hover:bg-gold/10"
              >
                View Cart & Checkout
              </Link>
            </div>
          </div>
          <div className="flex flex-1 justify-center">
            <div className="relative flex aspect-square w-full max-w-sm items-center justify-center overflow-hidden rounded-[3rem] border border-gold/40 bg-[#faf8f3]/10 shadow-2xl shadow-black/40 backdrop-blur">
              <span className="absolute inset-0 bg-gradient-to-tr from-garnet/40 via-transparent to-garnet/10" aria-hidden />
              <img
                src="/images/placeholders/product-placeholder.svg"
                alt="BCS Sports Art sample"
                className="z-10 h-64 w-64 object-cover drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-heading text-sm uppercase tracking-[0.45em] text-garnet/60">Featured Pieces</p>
            <h2 className="mt-3 font-heading text-3xl uppercase tracking-[0.2em] text-garnet">
              Collector Highlights
            </h2>
          </div>
          <Link
            to="/products"
            className="self-start rounded-full border border-garnet/20 px-5 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-garnet transition hover:bg-garnet/10"
          >
            View Entire Catalog
          </Link>
        </div>
        <div className="mt-10">
          <ProductGrid products={featuredProducts} />
        </div>
      </section>

      <section id="story" className="bg-white py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <p className="font-heading text-sm uppercase tracking-[0.45em] text-garnet/60">Our Story</p>
              <h3 className="mt-3 font-heading text-3xl uppercase tracking-[0.2em] text-garnet">
                Crafted by the Center of the Dynasty
              </h3>
              <p className="mt-4 text-sm text-garnet/80">
                Bryan Stork anchored the Florida State offensive line through the 2013 national championship season. Every product in the BCS Sports Art collection is designed, hand-signed, and authenticated by Bryan himself.
              </p>
              <p className="mt-4 text-sm text-garnet/80">
                From locker room photography to game-used equipment displays, each piece is curated to bring Seminole pride front and center. Expect meticulous materials, archival quality printing, and finishing touches worthy of a trophy case.
              </p>
            </div>
            <div className="space-y-6">
              {highlights.map((highlight) => (
                <div
                  key={highlight.title}
                  className="rounded-3xl border border-garnet/10 bg-[#faf8f3] p-6 shadow-lg shadow-gold/10"
                >
                  <h4 className="font-heading text-lg uppercase tracking-[0.25em] text-garnet">
                    {highlight.title}
                  </h4>
                  <p className="mt-3 text-sm text-garnet/70">{highlight.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="policies" className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
        <div className="text-center">
          <p className="font-heading text-sm uppercase tracking-[0.45em] text-garnet/60">Simple Policies</p>
          <h3 className="mt-3 font-heading text-3xl uppercase tracking-[0.2em] text-garnet">
            Collector-Friendly from Checkout to Delivery
          </h3>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Insured Shipping",
              description: "Every order ships insured with signature confirmation. Tracking details are delivered immediately after fulfillment.",
            },
            {
              title: "Certificate of Authenticity",
              description: "Each limited piece includes a signed COA from Bryan Stork with holographic verification.",
            },
            {
              title: "Concierge Support",
              description: "Need framing guidance or custom inscriptions? Our team responds within one business day.",
            },
          ].map((policy) => (
            <div key={policy.title} className="rounded-3xl border border-garnet/10 bg-white p-6 text-center shadow-lg shadow-gold/10">
              <h4 className="font-heading text-lg uppercase tracking-[0.25em] text-garnet">{policy.title}</h4>
              <p className="mt-3 text-sm text-garnet/70">{policy.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl rounded-[3rem] border border-garnet/15 bg-gradient-to-br from-garnet to-garnet-dark px-6 py-16 text-center text-gold shadow-2xl shadow-garnet/40">
        <h3 className="font-heading text-3xl uppercase tracking-[0.3em]">Built for Champions</h3>
        <p className="mt-4 text-sm text-gold/80">
          Outfit your space with the pieces that defined a dynasty. Every detail is signed off by Bryan, ensuring authenticity from locker room to living room.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/products"
            className="rounded-full bg-gold px-6 py-3 text-sm font-semibold uppercase tracking-[0.35em] text-garnet transition hover:bg-gold/90"
          >
            Explore the Catalog
          </Link>
          <a
            href="mailto:hello@bcssportsart.com"
            className="rounded-full border border-gold/70 px-6 py-3 text-sm font-semibold uppercase tracking-[0.35em] text-gold transition hover:bg-gold/10"
          >
            Request Custom Work
          </a>
        </div>
      </section>
    </div>
  );
}
