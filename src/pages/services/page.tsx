import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { usePageMeta } from "@/hooks/use-page-meta.ts";
import { PILLARS } from "@/lib/services.ts";
import { cn } from "@/lib/utils.ts";
import PageHero from "@/components/site/page-hero.tsx";
import { PAGE_IMAGES, PILLAR_IMAGES } from "@/lib/images.ts";
import { Eyebrow } from "@/components/site/section.tsx";
import CtaBanner from "@/components/site/cta-banner.tsx";

export default function ServicesPage() {
  usePageMeta(
    "Technology & Business Solutions | Togman Technologies",
    "Explore website and application development, IT infrastructure, CCTV and access control, backup power, business process improvement and growth consulting.",
  );

  return (
    <>
      <PageHero
        eyebrow="Services"
        image={PAGE_IMAGES.services}
        title="Solutions designed around the way you work."
        intro="Every organization has different goals, constraints and opportunities. Togman brings digital delivery, IT infrastructure, business consulting and product solutions together to help you solve the right problem with the right approach."
      />

      <nav aria-label="Service pillars" className="sticky top-18 z-30 border-b bg-background/90 backdrop-blur">
        <ul className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-5 py-2 lg:px-8">
          {PILLARS.map((p) => (
            <li key={p.id} className="shrink-0">
              <Link
                to={`#${p.id}`}
                className="block cursor-pointer rounded-md px-3 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <span className="text-primary">{p.number}</span> {p.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {PILLARS.map((p, i) => {
        const Icon = p.icon;
        return (
          <section
            key={p.id}
            id={p.id}
            className={cn("scroll-mt-32 py-20 lg:py-24", i % 2 === 1 && "bg-secondary/60")}
          >
            <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:px-8">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <span className="flex size-14 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <Icon className="size-7" aria-hidden />
                  </span>
                  <Eyebrow>
                    Pillar {p.number} — {p.title}
                  </Eyebrow>
                </div>
                <h2 className="text-3xl font-extrabold tracking-tight text-balance md:text-4xl">
                  {p.headline}
                </h2>
                {p.body.map((b) => (
                  <p key={b} className="text-lg leading-relaxed text-muted-foreground">
                    {b}
                  </p>
                ))}
                <Button asChild size="lg">
                  <Link to={p.cta.to}>
                    {p.cta.label} <ArrowRight />
                  </Link>
                </Button>
                {PILLAR_IMAGES[p.id] && (
                  <div className="overflow-hidden rounded-2xl">
                    <img
                      src={PILLAR_IMAGES[p.id].src}
                      alt={PILLAR_IMAGES[p.id].alt}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                )}
              </div>

              <div className="space-y-6">
                {p.items.length > 0 && (
                  <div className="rounded-xl border bg-card p-7">
                    <h3 className="pb-4 font-[Manrope] text-sm font-extrabold tracking-wider uppercase">
                      What We Do
                    </h3>
                    <ul className="grid gap-3">
                      {p.items.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-[15px]">
                          <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {p.offer && (
                  <div className="relative overflow-hidden rounded-xl bg-black p-7 text-white">
                    <span aria-hidden className="absolute inset-y-0 left-0 w-1 bg-[#F26A1B]" />
                    <p className="text-xs font-bold tracking-[0.2em] text-[#F26A1B] uppercase">
                      Commercial Offer
                    </p>
                    <h3 className="pt-2 font-[Manrope] text-xl font-bold">{p.offer.title}</h3>
                    <p className="pt-3 text-sm leading-relaxed text-white/70">
                      {p.offer.description}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </section>
        );
      })}

      <CtaBanner
        title="Not sure which service fits your challenge?"
        body="Tell us what you need to improve. We’ll help you identify a practical starting point."
        ctaLabel="Talk to Our Team"
      />
    </>
  );
}
