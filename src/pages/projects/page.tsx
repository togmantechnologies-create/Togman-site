import { Link } from "react-router-dom";
import { ArrowRight, Briefcase, FlaskConical, LayoutGrid } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { usePageMeta } from "@/hooks/use-page-meta.ts";
import { FEATURED_PRODUCTS } from "@/lib/products.ts";
import PageHero from "@/components/site/page-hero.tsx";
import { PAGE_IMAGES } from "@/lib/images.ts";
import { Section, SectionHeading } from "@/components/site/section.tsx";
import CtaBanner from "@/components/site/cta-banner.tsx";

const CARD_FIELDS = [
  "Project name",
  "Client / sector (only where approved)",
  "The challenge",
  "Our approach",
  "The solution delivered or proposed",
  "Outcome (only if verified)",
] as const;

export default function ProjectsPage() {
  usePageMeta("Projects & Solutions | Togman Technologies");

  return (
    <>
      <PageHero
        eyebrow="Projects"
        image={PAGE_IMAGES.projects}
        title="Ideas into systems. Challenges into solutions."
        intro="Our work spans digital experiences, IT solutions, business systems and product initiatives. We approach every engagement by understanding the challenge, defining the right scope and building towards a useful, maintainable outcome."
      />

      <Section id="selected-work">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div className="space-y-6">
            <Briefcase className="size-9 text-primary" aria-hidden />
            <SectionHeading
              eyebrow="Selected Work"
              title="Selected Client Work"
              intro="A selection of client engagements may be featured here once the scope, description and permission to publish are confirmed."
            />
            <Button asChild>
              <Link to="/contact">
                Discuss a Similar Project <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="rounded-xl border border-dashed bg-card p-7">
            <p className="pb-4 font-[Manrope] text-sm font-extrabold tracking-wider uppercase">
              How each case study will be presented
            </p>
            <ol className="grid gap-2">
              {CARD_FIELDS.map((f, i) => (
                <li key={f} className="flex items-center gap-4 rounded-md bg-secondary/70 px-4 py-3 text-sm">
                  <span className="font-serif font-bold text-primary">0{i + 1}</span>
                  {f}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <Section tone="muted" id="platforms">
        <div className="space-y-6">
          <LayoutGrid className="size-9 text-primary" aria-hidden />
          <SectionHeading
            eyebrow="Platforms & Products"
            title="Products & Platforms"
            intro="Explore Togman’s product initiatives, including TLX, Sledge and TogmanOS, alongside selected platforms available through our product ecosystem."
          />
        </div>
        <ul className="grid gap-4 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_PRODUCTS.map((p) => (
            <li key={p.id}>
              <Link
                to={`/products#${p.id}`}
                className="group flex h-full cursor-pointer flex-col gap-2 rounded-xl border bg-card p-6 transition-colors hover:border-primary/50"
              >
                <span className="text-xs font-semibold text-muted-foreground">{p.status}</span>
                <span className="font-serif text-2xl font-black">{p.name}</span>
                <span className="inline-flex items-center gap-1 pt-2 text-sm font-semibold text-primary">
                  View product <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="concepts">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6">
            <FlaskConical className="size-9 text-primary" aria-hidden />
            <SectionHeading
              eyebrow="Concepts & Prototypes"
              title="Concepts & Prototypes"
              intro="We explore technology concepts and prototypes that address operational needs. Prototype and concept work will be clearly labelled and not represented as deployed production systems."
            />
          </div>
          <div className="rounded-xl bg-black p-8 text-white">
            <p className="text-xs font-bold tracking-[0.2em] text-[#F26A1B] uppercase">
              Portfolio note
            </p>
            <p className="pt-3 leading-relaxed text-white/75">
              Project details, screenshots, client logos, performance metrics and testimonials are
              published only once approved. We do not publish confidential client information or
              imply that a concept has been deployed.
            </p>
          </div>
        </div>
      </Section>

      <CtaBanner
        title="Have a challenge you want to solve?"
        body="Let’s define the problem and explore the right approach."
        ctaLabel="Discuss a Project"
      />
    </>
  );
}
