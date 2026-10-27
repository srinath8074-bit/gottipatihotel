import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu as MenuIcon, X, Phone, MapPin, UtensilsCrossed } from "lucide-react";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

const NAV = [
  { label: "Menu", to: "/menu" as const, hash: "" },
  { label: "Our Story", to: "/" as const, hash: "story" },
  { label: "Signature Dishes", to: "/" as const, hash: "signatures" },
  { label: "Gallery", to: "/" as const, hash: "gallery" },
  { label: "Find Us", to: "/" as const, hash: "visit" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 text-ivory transition-all duration-500",
        scrolled ? "bg-charcoal/95 py-3 shadow-lg" : "bg-transparent py-6",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-10">
        <Link to="/" className="group leading-none" onClick={() => setOpen(false)}>
          <span className="block font-display text-lg font-bold tracking-[0.12em] md:text-xl">GOTTIPATI</span>
          <span className="eyebrow mt-1 block text-[0.55rem] text-brass">Military Hotel · <span className="telugu tracking-normal">మిలిటరీ హోటల్</span></span>
        </Link>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {NAV.map((n) => (
            <Link
              key={n.label}
              to={n.to}
              {...(n.hash ? { hash: n.hash } : {})}
              activeOptions={{ includeHash: true, exact: true }}
              className="relative text-sm tracking-wide text-ivory/80 transition hover:text-ivory after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-brass after:transition-transform hover:after:scale-x-100 data-[status=active]:text-ivory data-[status=active]:after:scale-x-100"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/" hash="reserve" className="hidden bg-chilli px-5 py-3 eyebrow text-primary-foreground transition hover:bg-chilli/85 sm:inline-block">
            Reserve a Table
          </Link>
          <button className="p-2 lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 top-0 -z-10 flex flex-col justify-center bg-charcoal px-8 lg:hidden">
          <nav className="flex flex-col gap-6" aria-label="Mobile">
            {NAV.map((n, i) => (
              <Link key={n.label} to={n.to} {...(n.hash ? { hash: n.hash } : {})} onClick={() => setOpen(false)} className="rise font-display text-4xl" style={{ animationDelay: `${i * 60}ms` }}>
                {n.label}
              </Link>
            ))}
            <Link to="/" hash="reserve" onClick={() => setOpen(false)} className="mt-6 bg-chilli py-4 text-center eyebrow text-primary-foreground">
              Reserve a Table
            </Link>
          </nav>
          <p className="telugu mt-10 text-brass">{SITE.telugu}</p>
        </div>
      )}
    </header>
  );
}

export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-brass/30 bg-charcoal text-ivory lg:hidden">
      <a href={SITE.phoneHref} className="flex flex-col items-center gap-1 py-3 eyebrow text-[0.6rem]"><Phone className="h-4 w-4 text-brass" />Call</a>
      <a href={SITE.mapsUrl} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-1 border-x border-brass/20 py-3 eyebrow text-[0.6rem]"><MapPin className="h-4 w-4 text-brass" />Directions</a>
      <Link to="/menu" className="flex flex-col items-center gap-1 py-3 eyebrow text-[0.6rem]"><UtensilsCrossed className="h-4 w-4 text-brass" />Menu</Link>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="grain bg-charcoal pb-28 pt-20 text-ivory lg:pb-12">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-4 md:px-10">
        <div className="md:col-span-2">
          <p className="font-display text-3xl font-bold tracking-[0.08em]">GOTTIPATI MILITARY HOTEL</p>
          <p className="telugu mt-2 text-brass">{SITE.telugu}</p>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/65">
            Andhra-style food in HITEC City — pulao, country chicken and bold regional flavour, served for dine-in, drive-through and delivery.
          </p>
        </div>
        <div className="text-sm text-ivory/75">
          <p className="eyebrow mb-4 text-brass">Visit</p>
          <p className="leading-relaxed">{SITE.address}</p>
          <a href={SITE.phoneHref} className="mt-3 block hover:text-ivory">{SITE.phoneDisplay}</a>
          <p className="mt-3">{SITE.openingNote}</p>
          <a href={SITE.mapsUrl} target="_blank" rel="noreferrer" className="mt-3 inline-block text-brass underline-offset-4 hover:underline">Get directions →</a>
        </div>
        <div className="text-sm">
          <p className="eyebrow mb-4 text-brass">Explore</p>
          <ul className="space-y-2 text-ivory/75">
            {NAV.map((n) => (
              <li key={n.label}><Link to={n.to} {...(n.hash ? { hash: n.hash } : {})} className="hover:text-ivory">{n.label}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-16 flex max-w-7xl flex-col justify-between gap-2 border-t border-ivory/10 px-5 pt-6 text-xs text-ivory/45 md:flex-row md:px-10">
        <p>© {new Date().getFullYear()} Gottipati Military Hotel. All rights reserved.</p>
        <p>Food imagery is illustrative.</p>
      </div>
    </footer>
  );
}
