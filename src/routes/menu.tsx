import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, Phone } from "lucide-react";
import { MENU, SITE, IMAGES } from "@/lib/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — Gottipati Military Hotel, HITEC City" },
      { name: "description", content: "Pulao, biryani, natu kodi, starters and more at Gottipati Military Hotel, Hyderabad." },
      { property: "og:title", content: "Menu — Gottipati Military Hotel" },
      { property: "og:description", content: "Pulao, biryani, natu kodi, starters and more." },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("All");
  const filtered = useMemo(
    () =>
      MENU.filter((g) => cat === "All" || g.category === cat)
        .map((g) => ({ ...g, items: g.items.filter((i) => i.toLowerCase().includes(q.toLowerCase())) }))
        .filter((g) => g.items.length),
    [q, cat],
  );

  return (
    <>
      <section className="grain relative overflow-hidden bg-charcoal pb-20 pt-40 text-ivory">
        <img src={IMAGES.spices} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-10">
          <p className="eyebrow rise text-brass">The Menu</p>
          <h1 className="rise mt-4 text-6xl font-bold md:text-8xl" style={{ animationDelay: "120ms" }}>The full table.</h1>
          <p className="telugu rise mt-4 text-brass" style={{ animationDelay: "240ms" }}>మెనూ</p>
        </div>
      </section>

      <div className="sticky top-[68px] z-30 border-b bg-ivory/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-4 md:flex-row md:items-center md:px-10">
          <div className="flex gap-2 overflow-x-auto pb-1 md:flex-1">
            {["All", ...MENU.map((m) => m.category)].map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                aria-pressed={cat === c}
                className={cn("shrink-0 border px-4 py-2 text-xs font-semibold tracking-wide transition", cat === c ? "border-charcoal bg-charcoal text-ivory" : "border-border hover:border-charcoal")}
              >
                {c}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 border-b border-charcoal/30 py-2 md:w-64">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search dishes" aria-label="Search dishes" className="w-full bg-transparent text-sm outline-none" />
          </label>
        </div>
      </div>

      <section className="mx-auto max-w-5xl px-5 py-20 md:px-10">
        {filtered.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-display text-3xl">Nothing on the plate for “{q}”.</p>
            <p className="mt-3 text-muted-foreground">Try another search, or call us to ask about a dish.</p>
          </div>
        ) : (
          <div className="space-y-16">
            {filtered.map((g, gi) => (
              <div key={g.category}>
                <div className="flex items-baseline gap-4 border-b border-brass pb-3">
                  <span className="eyebrow text-chilli">{String(gi + 1).padStart(2, "0")}</span>
                  <h2 className="text-3xl font-bold md:text-4xl">{g.category}</h2>
                </div>
                <ul>
                  {g.items.map((i) => (
                    <li key={i} className="flex items-baseline justify-between gap-4 border-b border-dashed py-5">
                      <span className="text-lg font-medium">{i}</span>
                      <span className="eyebrow text-[0.6rem] text-muted-foreground">Price on request</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        <div className="mt-20 flex flex-col items-start justify-between gap-6 bg-olive p-8 text-ivory md:flex-row md:items-center">
          <div>
            <p className="font-display text-2xl">A selection from our kitchen.</p>
            <p className="mt-1 text-sm text-ivory/70">Dishes, prices and availability change — call to confirm before you visit.</p>
          </div>
          <a href={SITE.phoneHref} className="inline-flex items-center gap-2 bg-chilli px-6 py-4 eyebrow text-primary-foreground hover:bg-chilli/85">
            <Phone className="h-4 w-4" /> Call to confirm
          </a>
        </div>
      </section>
    </>
  );
}
