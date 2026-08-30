import { brand } from "@/lib/content/brand";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-4 px-6 py-10 text-sm text-slate-700 md:grid-cols-3">
        <div>
          <p className="font-bold text-baja-ink">{brand.name}</p>
          <p className="mt-2">{brand.motto}</p>
        </div>
        <p>{brand.oneLine}</p>
        <div className="md:text-right">
          <p>{brand.digitalHome}</p>
          <p>{brand.phone}</p>
          <p>{brand.socialHandle} on Instagram and Facebook</p>
        </div>
      </div>
    </footer>
  );
}
