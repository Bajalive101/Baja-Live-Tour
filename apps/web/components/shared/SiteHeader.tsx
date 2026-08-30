import Link from "next/link";
import { brand } from "@/lib/content/brand";

const nav = [
  { href: "/tours", label: "Tours" },
  { href: "/about", label: "About" },
  { href: "/team", label: "Team" },
  { href: "/safety", label: "Safety" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" }
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link className="font-bold text-baja-ink" href="/">
          {brand.name}
        </Link>
        <nav className="hidden gap-5 text-sm font-medium text-slate-700 md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <Link className="rounded-panel bg-baja-cactus px-4 py-2 text-sm font-semibold text-white" href="/tours/winter-tour">
          Book My Adventure
        </Link>
      </div>
    </header>
  );
}
