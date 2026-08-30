import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-24">
      <p className="text-sm font-semibold uppercase tracking-wide text-baja-sea">404</p>
      <h1 className="mt-3 text-4xl font-bold">This trail is not mapped yet.</h1>
      <p className="mt-4 text-lg text-slate-700">Return to the tour catalog or contact the Baja Live Tour team.</p>
      <Link className="mt-8 inline-flex rounded-panel bg-baja-cactus px-5 py-3 font-semibold text-white" href="/tours">
        View tours
      </Link>
    </section>
  );
}
