import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, useCallback, type FormEvent } from "react";
import { ArrowUpRight, ArrowRight, Phone, MapPin, Star, X, ChevronLeft, ChevronRight } from "lucide-react";
import { IMAGES, SIGNATURES, SITE } from "@/lib/site";
import { Reveal, Seal } from "@/components/site/Reveal";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Gottipati Military Hotel — Andhra Pulao & Natu Kodi, HITEC City" },
      { name: "description", content: "Bold Andhra flavours, country chicken specialities and Chitti Muthyalu pulao beside Karachi Bakery, HITEC City, Hyderabad." },
      { property: "og:title", content: "Gottipati Military Hotel — Built on fire. Served with soul." },
      { property: "og:description", content: "Andhra pulao, natu kodi and bold regional flavour in HITEC City, Hyderabad." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Signatures />
      <Spotlight />
      <Story />
      <Flavour />
      <Reviews />
      <Gallery />
      <Reserve />
      <Visit />
    </>
  );
}

function Hero() {
  const img = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.innerWidth < 1024) return;
    const on = () => {
      if (img.current) img.current.style.transform = `translateY(${window.scrollY * 0.15}px)`;
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <section className="grain relative flex min-h-screen items-center overflow-hidden bg-charcoal text-ivory">
      <div ref={img} className="mask-in absolute inset-y-0 right-0 w-full lg:w-[62%]">
        <img src={IMAGES.heroPulao} alt="Chicken pulao in a brass bowl with curry leaves and star anise" width={1600} height={1200} className="h-full w-full object-cover object-right" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/60 to-transparent lg:via-charcoal/10" />
      </div>
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-24 pt-36 md:px-10">
        <p className="eyebrow rise text-brass">An Andhra culinary experience · Hyderabad</p>
        <h1 className="mt-6 text-[3.4rem] font-extrabold leading-[0.92] tracking-tight sm:text-7xl lg:text-[7.5rem]">
          <span className="rise block" style={{ animationDelay: "150ms" }}>BUILT ON</span>
          <span className="rise block text-chilli" style={{ animationDelay: "280ms" }}>FIRE.</span>
          <span className="rise block font-medium italic" style={{ animationDelay: "410ms" }}>Served with soul.</span>
        </h1>
        <div className="draw-line mt-10 h-px w-40 bg-brass" />
        <p className="telugu rise mt-6 text-lg text-brass" style={{ animationDelay: "550ms" }}>ఆంధ్ర రుచికి అసలైన చిరునామా.</p>
        <p className="rise mt-4 max-w-md text-ivory/75" style={{ animationDelay: "650ms" }}>
          Discover bold Andhra flavours, country chicken specialities, and comforting pulao crafted for unforgettable meals.
        </p>
        <div className="rise mt-10 flex flex-wrap gap-4" style={{ animationDelay: "780ms" }}>
          <Link to="/menu" className="group inline-flex items-center gap-3 bg-chilli px-7 py-4 eyebrow text-primary-foreground transition hover:bg-chilli/85">
            Explore the menu <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
          <Link to="/" hash="visit" className="inline-flex items-center gap-3 border border-ivory/40 px-7 py-4 eyebrow transition hover:border-brass hover:text-brass">
            Find our table
          </Link>
        </div>
      </div>
      <Seal className="absolute bottom-10 right-10 hidden h-28 w-28 lg:block" />
      <p className="eyebrow absolute bottom-10 left-1/2 hidden -translate-x-1/2 text-[0.6rem] text-ivory/50 md:block">HITEC City, Hyderabad · Scroll ↓</p>
    </section>
  );
}

function Marquee() {
  const t = "ANDHRA FLAVOUR • TELUGU FOOD CULTURE • PULAO • COUNTRY CHICKEN • MADE FOR THE HUNGRY • ";
  return (
    <div className="overflow-hidden border-y border-brass/30 bg-olive py-4 text-ivory" aria-hidden="true">
      <div className="marquee flex w-max whitespace-nowrap font-display text-lg italic tracking-wide">
        <span>{t.repeat(3)}</span>
        <span>{t.repeat(3)}</span>
      </div>
    </div>
  );
}

function SectionHead({ eyebrow, title, copy, dark }: { eyebrow: string; title: string; copy?: string; dark?: boolean }) {
  return (
    <Reveal className="max-w-2xl">
      <p className="eyebrow text-chilli">{eyebrow}</p>
      <h2 className="mt-4 text-4xl font-bold leading-[1.05] md:text-6xl">{title}</h2>
      {copy && <p className={cn("mt-5 text-lg", dark ? "text-ivory/70" : "text-muted-foreground")}>{copy}</p>}
    </Reveal>
  );
}

function Signatures() {
  const spans = ["md:col-span-7 md:row-span-2", "md:col-span-5", "md:col-span-5", "md:col-span-4", "md:col-span-4", "md:col-span-4"];
  const aspect = ["aspect-[4/5] md:aspect-auto md:h-full", "aspect-[4/3]", "aspect-[4/3]", "aspect-square", "aspect-square", "aspect-square"];
  return (
    <section id="signatures" className="scroll-mt-20 py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHead eyebrow="The Signatures" title="Flavours that mean business." copy="From comforting pulao to bold country chicken preparations, discover the dishes that bring the table together." />
          <Link to="/menu" className="eyebrow inline-flex items-center gap-2 border-b border-charcoal pb-1 hover:text-chilli">View full menu <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-12">
          {SIGNATURES.map((d, i) => (
            <Reveal key={d.name} delay={(i % 3) * 100} className={spans[i]}>
              <Link to="/menu" className="group flex h-full flex-col">
                <div className={cn("relative overflow-hidden bg-charcoal", aspect[i], i === 0 && "md:min-h-[520px]")}>
                  <img src={d.image} alt={d.name} loading="lazy" width={1024} height={1024} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  <span className="eyebrow absolute left-4 top-4 bg-charcoal/80 px-3 py-1.5 text-[0.6rem] text-brass">{d.category}</span>
                  <span className="absolute bottom-0 left-0 h-1 w-0 bg-chilli transition-all duration-500 group-hover:w-full" />
                </div>
                <div className="flex items-start justify-between gap-4 pt-5 transition group-hover:translate-x-1">
                  <div>
                    <h3 className={cn("font-bold", i === 0 ? "text-3xl" : "text-2xl")}>{d.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{d.description}</p>
                  </div>
                  <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-chilli transition group-hover:-translate-y-1" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Spotlight() {
  return (
    <section className="grain relative overflow-hidden bg-olive text-ivory">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 md:px-10 lg:grid-cols-2 lg:py-0">
        <Reveal className="lg:py-32">
          <p className="eyebrow text-brass">Signature spotlight · Chitti Muthyalu Kodi Pulav</p>
          <h2 className="mt-6 text-5xl font-extrabold leading-[0.95] md:text-7xl">ONE PLATE.<br /><span className="font-medium italic text-brass">A whole lot of character.</span></h2>
          <p className="mt-8 max-w-md text-ivory/75">
            Discover the appeal of Chitti Muthyalu Kodi Pulav, a distinctive pulao experience associated with the restaurant's Andhra-inspired menu.
          </p>
          <Link to="/menu" className="mt-10 inline-flex items-center gap-3 bg-chilli px-7 py-4 eyebrow text-primary-foreground hover:bg-chilli/85">See the pulao <ArrowRight className="h-4 w-4" /></Link>
        </Reveal>
        <Reveal delay={150} className="relative lg:h-full">
          <img src={IMAGES.heroPulao} alt="Chitti Muthyalu chicken pulao" loading="lazy" className="aspect-square w-full object-cover lg:aspect-auto lg:h-[720px]" />
          <img src={IMAGES.spices} alt="" loading="lazy" className="absolute -bottom-8 -left-8 hidden h-40 w-40 border-4 border-olive object-cover md:block" />
        </Reveal>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section id="story" className="scroll-mt-20 py-24 md:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 md:px-10 lg:grid-cols-12">
        <Reveal className="relative lg:col-span-5">
          <img src={IMAGES.table} alt="Banana leaf and brass bowls laid on a dining table" loading="lazy" width={1024} height={1280} className="aspect-[4/5] w-full object-cover" />
          <p className="telugu absolute -right-4 top-8 bg-chilli px-4 py-2 text-sm text-primary-foreground">రుచి · ఆతిథ్యం</p>
        </Reveal>
        <div className="lg:col-span-6 lg:col-start-7">
          <SectionHead eyebrow="The Gottipati Experience" title="Rooted in flavour. Made for the table." />
          <Reveal delay={100} className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>Gottipati Military Hotel brings the bold, unapologetic flavours of Andhra cooking to HITEC City — food with heat, depth and generosity.</p>
            <p>Pulao made with small-grain rice, country chicken dishes, and plates meant to be passed around. Come in to dine, drive through, or have it delivered.</p>
          </Reveal>
          <div className="mt-12 grid grid-cols-3 border-t border-brass">
            {[["01", "Andhra & Rayalaseema"], ["02", "Dine-in · Drive-through"], ["03", "No-contact delivery"]].map(([n, t], i) => (
              <Reveal key={n} delay={i * 100} className="border-r border-brass/40 pr-4 pt-5 last:border-r-0">
                <p className="font-display text-2xl text-chilli">{n}</p>
                <p className="mt-2 text-sm font-semibold">{t}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Flavour() {
  return (
    <section className="grain bg-charcoal py-24 text-ivory md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <SectionHead dark eyebrow="Andhra character" title="THE FLAVOUR IS IN THE DETAILS." copy="Rich textures. Bold regional character. Food that invites you to slow down, share, and savour." />
        <div className="relative mt-16 grid grid-cols-12 gap-4">
          <Reveal className="col-span-7 md:col-span-5"><img src={IMAGES.spices} alt="Dried red chillies and whole spices" loading="lazy" className="aspect-[3/4] w-full object-cover" /></Reveal>
          <Reveal delay={120} className="col-span-5 mt-24 md:col-span-4"><img src={IMAGES.natuKodi} alt="Country chicken fry" loading="lazy" className="aspect-square w-full object-cover" /></Reveal>
          <Reveal delay={240} className="col-span-8 col-start-3 -mt-10 md:col-span-3 md:mt-48"><img src={IMAGES.fishTikka} alt="Fish tikka" loading="lazy" className="aspect-[4/5] w-full object-cover" /></Reveal>
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-10 lg:grid-cols-2">
        <SectionHead eyebrow="Good food. Good company." title="Hyderabad keeps coming back." />
        <Reveal className="flex items-end gap-8 border-l-2 border-chilli pl-8">
          <div>
            <p className="font-display text-8xl font-extrabold leading-none md:text-9xl">{SITE.rating}</p>
            <div className="mt-3 flex gap-1 text-brass">{[0, 1, 2, 3].map((i) => <Star key={i} className="h-5 w-5 fill-current" />)}<Star className="h-5 w-5" /></div>
          </div>
          <div className="pb-2">
            <p className="text-lg font-semibold">{SITE.reviews} Google reviews</p>
            <p className="text-sm text-muted-foreground">As listed on Google Maps</p>
            <a href={SITE.mapsUrl} target="_blank" rel="noreferrer" className="eyebrow mt-4 inline-flex items-center gap-1 text-chilli hover:underline">Read reviews <ArrowUpRight className="h-3 w-3" /></a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const GALLERY = [
  { src: IMAGES.heroPulao, alt: "Chicken pulao in a brass bowl", cls: "md:col-span-2 md:row-span-2" },
  { src: IMAGES.lollipop, alt: "Chicken lollipop with lemon and onion", cls: "" },
  { src: IMAGES.biryani, alt: "Chicken biryani in a clay pot", cls: "" },
  { src: IMAGES.table, alt: "Dining table set with banana leaf", cls: "md:row-span-2" },
  { src: IMAGES.muttonPulao, alt: "Mutton pulao in a copper handi", cls: "" },
  { src: IMAGES.natuKodi, alt: "Natu kodi fry", cls: "" },
];

function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const go = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + GALLERY.length) % GALLERY.length)), []);
  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open, go]);

  return (
    <section id="gallery" className="scroll-mt-20 bg-muted py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <SectionHead eyebrow="Gallery" title="From the kitchen." />
        <div className="mt-14 grid auto-rows-[220px] grid-cols-2 gap-3 md:grid-cols-4">
          {GALLERY.map((g, i) => (
            <button key={i} onClick={() => setOpen(i)} className={cn("group relative overflow-hidden bg-charcoal", g.cls)} aria-label={`View ${g.alt}`}>
              <img src={g.src} alt={g.alt} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105 group-hover:opacity-85" />
            </button>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">Images are illustrative of our cuisine.</p>
      </div>
      {open !== null && (
        <div role="dialog" aria-modal="true" aria-label={GALLERY[open]!.alt} className="fixed inset-0 z-[60] flex items-center justify-center bg-charcoal/95 p-4" onClick={() => setOpen(null)}>
          <img src={GALLERY[open]!.src} alt={GALLERY[open]!.alt} className="max-h-[85vh] max-w-full object-contain" onClick={(e) => e.stopPropagation()} />
          <button autoFocus aria-label="Close" className="absolute right-5 top-5 p-2 text-ivory" onClick={() => setOpen(null)}><X className="h-7 w-7" /></button>
          <button aria-label="Previous" className="absolute left-3 p-2 text-ivory" onClick={(e) => { e.stopPropagation(); go(-1); }}><ChevronLeft className="h-8 w-8" /></button>
          <button aria-label="Next" className="absolute right-3 p-2 text-ivory" onClick={(e) => { e.stopPropagation(); go(1); }}><ChevronRight className="h-8 w-8" /></button>
        </div>
      )}
    </section>
  );
}

function Reserve() {
  const [err, setErr] = useState<string | null>(null);
  const [ready, setReady] = useState<string | null>(null);
  const today = new Date().toISOString().slice(0, 10);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const phone = String(f.get("phone") || "").trim();
    const date = String(f.get("date") || "");
    const time = String(f.get("time") || "");
    const size = String(f.get("size") || "");
    if (!name || !date || !time || !size) return setErr("Please fill in your name, date, time and party size.");
    if (!/^[+\d\s-]{8,}$/.test(phone)) return setErr("Please enter a valid phone number.");
    setErr(null);
    const msg = `Hello Gottipati Military Hotel, I'd like to request a table.\nName: ${name}\nPhone: ${phone}\nDate: ${date}\nTime: ${time}\nGuests: ${size}`;
    setReady(`https://wa.me/918886232328?text=${encodeURIComponent(msg)}`);
  }

  const field = "w-full border-b border-ivory/30 bg-transparent py-3 text-ivory outline-none focus:border-brass [color-scheme:dark]";
  return (
    <section id="reserve" className="grain scroll-mt-20 bg-charcoal py-24 text-ivory md:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 md:px-10 lg:grid-cols-2">
        <div>
          <SectionHead dark eyebrow="Reserve a table" title="Bring the whole table." copy="Send us your request and the restaurant will confirm availability. For same-day tables, calling is quickest." />
          <a href={SITE.phoneHref} className="mt-8 inline-flex items-center gap-3 border border-brass px-6 py-4 eyebrow text-brass hover:bg-brass hover:text-charcoal"><Phone className="h-4 w-4" /> {SITE.phoneDisplay}</a>
        </div>
        <Reveal>
          {ready ? (
            <div className="border border-brass/40 p-8">
              <p className="font-display text-3xl">Almost there.</p>
              <p className="mt-3 text-ivory/70">Your request isn't booked yet. Send it on WhatsApp and the restaurant will reply to confirm — or simply call.</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href={ready} target="_blank" rel="noreferrer" className="bg-chilli px-6 py-4 eyebrow text-primary-foreground hover:bg-chilli/85">Send on WhatsApp</a>
                <a href={SITE.phoneHref} className="border border-ivory/40 px-6 py-4 eyebrow">Call instead</a>
                <button onClick={() => setReady(null)} className="eyebrow text-ivory/60 underline">Edit</button>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="grid gap-6 sm:grid-cols-2">
              <label className="eyebrow text-[0.6rem] text-brass">Date<input name="date" type="date" min={today} className={field} /></label>
              <label className="eyebrow text-[0.6rem] text-brass">Time<input name="time" type="time" min="11:30" className={field} /></label>
              <label className="eyebrow text-[0.6rem] text-brass">Party size
                <select name="size" defaultValue="" className={cn(field, "bg-charcoal")}>
                  <option value="" disabled>Select</option>
                  {Array.from({ length: 12 }, (_, i) => <option key={i} value={i + 1}>{i + 1}{i === 11 ? "+" : ""} guests</option>)}
                </select>
              </label>
              <label className="eyebrow text-[0.6rem] text-brass">Name<input name="name" autoComplete="name" className={field} /></label>
              <label className="eyebrow text-[0.6rem] text-brass sm:col-span-2">Phone<input name="phone" type="tel" autoComplete="tel" className={field} /></label>
              {err && <p role="alert" className="text-sm text-chilli sm:col-span-2">{err}</p>}
              <button className="bg-chilli px-6 py-4 eyebrow text-primary-foreground hover:bg-chilli/85 sm:col-span-2">Request a table</button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}

function Visit() {
  return (
    <section id="visit" className="scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHead eyebrow="Find us" title="YOUR NEXT MEAL IS HERE." />
          <Reveal className="mt-10 border border-border bg-card p-8">
            <MapPin className="h-6 w-6 text-chilli" />
            <p className="mt-4 text-lg leading-relaxed">{SITE.address}</p>
            <p className="mt-4 text-muted-foreground">{SITE.openingNote}</p>
            <a href={SITE.phoneHref} className="mt-2 block font-semibold hover:text-chilli">{SITE.phoneDisplay}</a>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={SITE.mapsUrl} target="_blank" rel="noreferrer" className="bg-chilli px-6 py-4 eyebrow text-primary-foreground hover:bg-chilli/85">Get directions</a>
              <a href={SITE.phoneHref} className="border border-charcoal px-6 py-4 eyebrow hover:bg-charcoal hover:text-ivory">Call the restaurant</a>
              {SITE.orderUrl && <a href={SITE.orderUrl} target="_blank" rel="noreferrer" className="border border-charcoal px-6 py-4 eyebrow">Order online</a>}
            </div>
          </Reveal>
        </div>
        <Reveal delay={120} className="min-h-[420px] lg:col-span-7">
          <iframe title="Map to Gottipati Military Hotel" src={SITE.mapsEmbed} loading="lazy" className="h-full min-h-[420px] w-full grayscale-[60%]" referrerPolicy="no-referrer-when-downgrade" />
        </Reveal>
      </div>
    </section>
  );
}
