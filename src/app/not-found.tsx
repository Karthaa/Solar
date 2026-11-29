import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x py-24 md:py-32">
      <p className="eyebrow">Page not found</p>
      <h1 className="mt-4 text-[length:var(--text-display-lg)] text-forest">This page is not here.</h1>
      <p className="mt-4 text-lg text-charcoal/75">It may have moved. Try one of these instead.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn-primary">Home</Link>
        <Link href="/technology" className="btn-outline">Technology</Link>
        <Link href="/contact" className="btn-outline">Contact</Link>
      </div>
    </section>
  );
}
