import { usePageMeta } from "@/hooks/use-page-meta.ts";
import { EXECUTIVES } from "@/lib/company.ts";
import PageHero from "@/components/site/page-hero.tsx";
import { PAGE_IMAGES } from "@/lib/images.ts";
import { Section } from "@/components/site/section.tsx";
import CtaBanner from "@/components/site/cta-banner.tsx";
import ExecutiveCard from "./_components/executive-card.tsx";

export default function ExecutivesPage() {
  usePageMeta("Meet the Executives | Togman Technologies");

  return (
    <>
      <PageHero
        eyebrow="Meet the Executives"
        image={PAGE_IMAGES.executives}
        title="Leadership grounded in strategy, execution and impact."
        intro="Togman Technologies brings together leadership across business strategy, technology, operations, finance and public-sector consulting. Our focus is to connect the right expertise with the right problems—and turn plans into practical outcomes."
      />
      <Section>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {EXECUTIVES.map((e) => (
            <li key={e.name}>
              <ExecutiveCard {...e} />
            </li>
          ))}
        </ul>
      </Section>
      <CtaBanner
        title="Looking for a technology and consulting partner for your organization?"
        body="Start a conversation with our team."
        ctaLabel="Start a Conversation"
      />
    </>
  );
}
