import { usePageMeta } from "@/hooks/use-page-meta.ts";
import { METHODOLOGY, VALUES } from "@/lib/company.ts";
import PageHero from "@/components/site/page-hero.tsx";
import { PAGE_IMAGES } from "@/lib/images.ts";
import { Section, SectionHeading } from "@/components/site/section.tsx";
import CtaBanner from "@/components/site/cta-banner.tsx";
import ProofArea from "../_components/proof-area.tsx";
import LogoCarousel from "./_components/logo-carousel.tsx";

export default function AboutPage() {
  usePageMeta(
    "About Togman Technologies | Our Vision, Mission & Methodology",
    "Learn about Togman Technologies, our vision, mission, RICHE values and practical approach to connecting people, systems and technology.",
  );

  return (
    <>
      <PageHero
        eyebrow="About Togman"
        image={PAGE_IMAGES.about}
        intro="A technology consulting and solutions company helping businesses and institutions solve real operational challenges."
        title="Technology with purpose. Systems that work. People at the centre."
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <SectionHeading eyebrow="Who we are" title="About Togman" />
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              Togman Technologies Ltd is a technology consulting and solutions company based in
              Abuja, Nigeria. We help businesses and institutions address real operational
              challenges through digital solutions, IT infrastructure, connected business systems
              and strategic consulting.
            </p>
            <p>
              Our work sits at the intersection of people, systems and technology. We believe the
              best solutions are not simply installed—they are designed around the people who use
              them, the processes they support and the outcomes an organization needs to achieve.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="dark">
        <div className="grid gap-6 md:grid-cols-2">
          {[
            {
              label: "Our Vision",
              copy: "To become a globally respected technology and business solutions company, connecting people, systems and technology to help organizations operate intelligently, grow sustainably and create measurable value.",
            },
            {
              label: "Our Mission",
              copy: "To empower businesses and institutions with practical digital solutions, reliable IT infrastructure, integrated business systems and strategic consulting that improve performance, strengthen decision-making and enable sustainable growth.",
            },
          ].map((item) => (
            <div key={item.label} className="space-y-5 rounded-xl border border-white/10 bg-white/[0.03] p-8 md:p-10">
              <h2 className="text-sm font-bold tracking-[0.22em] text-[#F26A1B] uppercase">
                {item.label}
              </h2>
              <p className="font-[Manrope] text-xl leading-relaxed font-semibold md:text-2xl">
                {item.copy}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="values">
        <SectionHeading eyebrow="Our Values" title="RICHE" intro="The principles behind how we work." />
        <div className="grid gap-4 pt-12 sm:grid-cols-2 lg:grid-cols-5">
          {VALUES.map((v) => (
            <div key={v.title} className="space-y-4 rounded-xl border bg-card p-6">
              <span className="flex size-12 items-center justify-center rounded-full bg-primary font-serif text-xl font-black text-primary-foreground">
                {v.letter}
              </span>
              <h3 className="font-[Manrope] text-sm font-extrabold tracking-wider uppercase">
                {v.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{v.copy}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="muted" id="methodology">
        <SectionHeading eyebrow="How we work" title="Our Methodology" />
        <ol className="relative space-y-4 pt-12">
          {METHODOLOGY.map((m) => (
            <li
              key={m.step}
              className="grid gap-3 rounded-xl border bg-card p-6 md:grid-cols-[100px_200px_1fr] md:items-center md:gap-8 md:p-8"
            >
              <span className="font-serif text-4xl font-black text-primary">{m.step}</span>
              <h3 className="font-[Manrope] text-lg font-extrabold tracking-wider uppercase">
                {m.title}
              </h3>
              <p className="leading-relaxed text-muted-foreground">{m.copy}</p>
            </li>
          ))}
        </ol>
      </Section>

      <ProofArea />

      <LogoCarousel />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <SectionHeading eyebrow="Why Togman" title="Why Togman" />
          <p className="text-lg leading-relaxed text-muted-foreground">
            We connect business context with technology execution. That means we take time to
            understand what needs to improve, recommend solutions that fit the real need and keep
            the focus on usability, reliability and value. Our role is to help clients make
            better-informed decisions about people, systems and technology.
          </p>
        </div>
      </Section>

      <CtaBanner
        title="Have a business or technology challenge to solve? Let’s explore it together."
        ctaLabel="Start a Conversation"
      />
    </>
  );
}
