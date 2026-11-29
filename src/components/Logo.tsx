/** The official Greenline Solar Plus logo, used exactly as supplied (background made transparent only). */
export function Logo({ light = false, className = "h-14 sm:h-16 lg:h-[72px]" }: { light?: boolean; className?: string }) {
  const img = (
    <picture>
      <source type="image/webp" srcSet="/brand/greenline-logo.webp" />
      <img src="/brand/greenline-logo.png" alt="Greenline Solar Plus, Energy Solution" width={489} height={248} className={`w-auto ${className}`} />
    </picture>
  );
  // The logo's lettering is dark, so on dark backgrounds it sits on a light panel to stay legible and unchanged.
  return light ? <span className="inline-block rounded-2xl bg-paper px-4 py-3">{img}</span> : img;
}
