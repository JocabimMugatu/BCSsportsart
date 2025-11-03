import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center bg-white px-4 text-center">
      <p className="font-heading text-sm uppercase tracking-[0.45em] text-garnet/60">Page Not Found</p>
      <h1 className="mt-4 font-heading text-4xl uppercase tracking-[0.25em] text-garnet">404</h1>
      <p className="mt-4 max-w-md text-sm text-garnet/70">
        The page you were looking for has been moved or no longer exists. Let&apos;s get you back to championship art.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-full border border-garnet px-6 py-3 text-xs font-semibold uppercase tracking-[0.35em] text-garnet transition hover:bg-garnet hover:text-gold"
      >
        Return Home
      </Link>
    </div>
  );
}
