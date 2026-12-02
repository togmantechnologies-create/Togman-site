import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, Phone } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { usePageMeta } from "@/hooks/use-page-meta.ts";
import { PILLARS } from "@/lib/services.ts";
import { FEATURED_PRODUCTS } from "@/lib/products.ts";
import { METHODOLOGY } from "@/lib/company.ts";
import { HOME_IMAGES } from "@/lib/images.ts";
import { CONTACT } from "@/lib/site.ts";
import { Eyebrow, Section, SectionHeading } from "@/components/site/section.tsx";
import ProductCard from "@/components/site/product-card.tsx";
import Reveal from "@/components/site/reveal.tsx";
import HeroSlideshow from "./_components/hero-slideshow.tsx";
import PillarImageCard from "./_components/pillar-image-card.tsx";
import ProofArea from "./_components/proof-area.tsx";

const MARQUEE_ITEMS = [
  "Web & Mobile Apps",
  "Cloud & Security",
  "Structured Cabling",
  "CCTV & Access Control",
  "Solar & Backup Power",
  "Process Improvement",
  "Revenue Strategy",
  "Digital Transformation",
  "ERP & HR Platforms",
] as const;

const APPROACH = ["Business objectives", "People", "Processes", "Technology"] as const;
const WHY_POINTS = [
  { title: "Business-first thinking", copy: "We solve the operational problem behind every request." },
  { title: "Practical technology", copy: "Solutions sized to your needs, budget and team." },
  { title: "Integrated delivery", copy: "One partner across digital, infrastructure and strategy." },
  { title: "Measurable value", copy: "Clear success measures agreed before work begins." },
] as const;
const HOME_METHOD = ["Discover", "Design", "Deliver", "Improve"] as const;

export default function Index() {
  usePageMeta(
    "Togman Technologies | Digital Solutions, IT Infrastructure & Business Consulting",
    "Togman Technologies helps businesses and institutions with digital solutions, IT infrastructure, connected business systems and strategic consulting.",
  );

  return (
    <>
      <HeroSlideshow />
      <CapabilityMarquee />

      <Section id="what-we-do">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-end lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="What We Do"
              title="Four pillars. One partner for your entire technology journey."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Technology should make work simpler, decisions clearer and growth more achievable. We
              combine the right people, systems and technology to move organizations from
              fragmented processes to connected, practical solutions.
            </p>
          </Reveal>
        </div>
        <div className="grid gap-5 pt-14 md:grid-cols-2 xl:grid-cols-4">
          {PILLARS.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08}>
              <PillarImageCard pillar={p} />
            </Reveal>
          ))}
        </div>
      </Section>

      <ApproachSection />

      <Section id="methodology">
        <Reveal>
          <SectionHeading
            eyebrow="Our Methodology"
            title="Discover. Design. Deliver. Improve."
            intro="A clear, accountable path from first conversation to lasting results—so you always know what happens next."
          />
        </Reveal>
        <div className="relative grid gap-5 pt-14 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_METHOD.map((step, i) => (
            <Reveal key={step} delay={i * 0.1}>
              <div className="relative h-full space-y-4 rounded-2xl border bg-card p-7 transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_20px_50px_-20px_rgba(242,106,27,0.35)]">
                <span className="relative flex size-14 items-center justify-center rounded-full bg-primary font-serif text-lg font-black text-primary-foreground shadow-[0_10px_30px_-8px_rgba(242,106,27,0.7)]">
                  0{i + 1}
                </span>
                <h3 className="text-xl font-bold">{step}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {METHODOLOGY.find((m) => m.title === step)?.copy}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <Button asChild variant="link" className="mt-6 px-0">
          <Link to="/about#methodology">
            See our full five-step methodology <ArrowRight />
          </Link>
        </Button>
      </Section>

      <WhySection />

      <Section id="products-preview">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="Products"
              title="Platforms built to run modern organizations."
              intro="Talent access, business operations and organizational workflows—alongside selected third-party products from our partner ecosystem."
            />
          </Reveal>
          <Button asChild className="self-start md:self-auto">
            <Link to="/products">
              Explore All Products <ArrowRight />
            </Link>
          </Button>
        </div>
        <div className="grid gap-5 pt-12 md:grid-cols-2 xl:grid-cols-4">
          {FEATURED_PRODUCTS.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08} className="h-full">
              <ProductCard product={p} compact />
            </Reveal>
          ))}
        </div>
      </Section>

      <ProofArea />
      <FinalCta />
    </>
  );
}

// Infinite scrolling strip of capabilities beneath the hero.
function CapabilityMarquee() {
  const reduceMotion = useReducedMotion();
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="overflow-hidden border-b bg-primary py-4 text-primary-foreground">
      <motion.div
        className="flex w-max gap-10 pr-10"
        animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 40, ease: "linear", repeat: Infinity }}
      >
        {items.map((item, i) => (
          <span key={`${item}-${i}`} className="flex shrink-0 items-center gap-10 font-[Manrope] text-sm font-extrabold tracking-wider uppercase">
            {item}
            <span aria-hidden className="size-1.5 rounded-full bg-current opacity-60" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function ApproachSection() {
  return (
    <section className="relative isolate overflow-hidden bg-black py-24 text-white lg:py-32">
      <img
        src={HOME_IMAGES.approach.src}
        alt={HOME_IMAGES.approach.alt}
        loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-40"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/85 to-black/40" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:items-center lg:px-8">
        <Reveal className="space-y-6">
          <Eyebrow className="text-[#F26A1B]">One Connected Approach</Eyebrow>
          <h2 className="text-3xl font-extrabold tracking-tight text-balance md:text-4xl lg:text-5xl">
            Technology only matters when people can use it.
          </h2>
          <p className="text-lg leading-relaxed text-white/75">
            Good technology is not just about software or equipment. It is about how people use
            systems to get meaningful work done. We connect business objectives, people, processes
            and technology—so every solution has a clear purpose.
          </p>
        </Reveal>
        <div className="grid gap-3 sm:grid-cols-2">
          {APPROACH.map((item, i) => (
            <Reveal key={item} delay={i * 0.08}>
              <div className="flex items-center gap-4 rounded-xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-md transition-colors hover:border-[#F26A1B]/60">
                <span className="font-serif text-sm font-bold text-[#F26A1B]">0{i + 1}</span>
                <span className="font-[Manrope] text-lg font-bold">{item}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhySection() {
  return (
    <Section tone="muted" id="why-togman">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <Reveal className="relative">
          <div className="relative overflow-hidden rounded-2xl">
            <img
              src={HOME_IMAGES.why.src}
              alt={HOME_IMAGES.why.alt}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover sm:aspect-[4/3] lg:aspect-[4/5]"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
          <div className="absolute -bottom-6 left-6 rounded-xl bg-card p-5 shadow-2xl sm:left-auto sm:-right-6">
            <p className="font-serif text-3xl font-black text-primary">100%</p>
            <p className="text-sm font-semibold text-muted-foreground">Focused on your outcomes</p>
          </div>
        </Reveal>
        <div className="space-y-8 pt-6 lg:pt-0">
          <Reveal>
            <SectionHeading
              eyebrow="Why Togman"
              title="We look beyond the request to the problem behind it."
              intro="That is how we recommend solutions that are relevant, usable and aligned with the way your organization actually works."
            />
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2">
            {WHY_POINTS.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <div className="flex h-full items-start gap-3 rounded-xl bg-card p-5">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="size-4" aria-hidden />
                  </span>
                  <div className="space-y-1">
                    <p className="font-[Manrope] font-bold">{p.title}</p>
                    <p className="text-sm text-muted-foreground">{p.copy}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

function FinalCta() {
  return (
    <section className="px-5 py-20 lg:px-8">
      <Reveal>
        <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-3xl bg-black px-8 py-16 text-white md:px-14 md:py-24">
          <img
            src={HOME_IMAGES.cta.src}
            alt=""
            aria-hidden
            loading="lazy"
            className="absolute inset-0 -z-20 h-full w-full object-cover opacity-50"
          />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/80 to-black/30" />
          <div aria-hidden className="absolute -right-20 -bottom-20 -z-10 size-96 rounded-full bg-[#F26A1B]/30 blur-[120px]" />
          <div className="max-w-2xl space-y-6">
            <Eyebrow className="text-[#F26A1B]">Free Discovery Call</Eyebrow>
            <h2 className="text-3xl font-extrabold tracking-tight text-balance md:text-5xl">
              Ready to make technology work harder for your organization?
            </h2>
            <p className="text-lg leading-relaxed text-white/75">
              Tell us what you want to improve. In one conversation, we will help you map a
              practical next step—no obligation.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="xl" className="bg-[#F26A1B] text-white hover:bg-[#F26A1B]/90">
                <Link to="/contact">
                  Let’s Talk <ArrowRight />
                </Link>
              </Button>
              <Button
                asChild
                size="xl"
                className="border border-white/25 bg-white/10 text-white backdrop-blur-md hover:bg-white/20"
              >
                <a href={CONTACT.phoneHref}>
                  <Phone /> {CONTACT.phone}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
