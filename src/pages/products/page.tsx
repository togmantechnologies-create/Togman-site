import { usePageMeta } from "@/hooks/use-page-meta.ts";
import { FEATURED_PRODUCTS, PORTFOLIO_PRODUCTS } from "@/lib/products.ts";
import PageHero from "@/components/site/page-hero.tsx";
import { PAGE_IMAGES } from "@/lib/images.ts";
import { Section, SectionHeading } from "@/components/site/section.tsx";
import ProductCard from "@/components/site/product-card.tsx";
import CtaBanner from "@/components/site/cta-banner.tsx";

export default function ProductsPage() {
  usePageMeta(
    "Business Platforms & Technology Products | Togman Technologies",
    "Explore Togman platforms TLX, Sledge and TogmanOS, plus TinERP and selected products available through our technology ecosystem.",
  );

  return (
    <>
      <PageHero
        eyebrow="Products"
        image={PAGE_IMAGES.products}
        title="Products built for better work."
        intro="Our product portfolio brings together Togman-developed platforms and selected solutions from our wider product ecosystem. Each product has a distinct purpose. We help organizations explore the use case, product fit and next steps before committing."
      />

      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          {FEATURED_PRODUCTS.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </Section>

      <Section tone="muted" id="portfolio">
        <SectionHeading
          eyebrow="Ecosystem"
          title="Additional Product Portfolio"
          intro="The wider product ecosystem includes the following named solutions. The specific scope, availability, deployment arrangements and commercial terms should be confirmed for each product."
        />
        <ul className="grid gap-3 pt-12 sm:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_PRODUCTS.map((p) => (
            <li key={p.name} className="flex items-baseline gap-4 rounded-lg border bg-card p-5">
              <span className="min-w-24 font-serif text-lg font-black text-primary">{p.name}</span>
              <span className="text-sm text-muted-foreground">{p.description}</span>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBanner
        title="Looking for a platform to support a specific business process?"
        body="Tell us what you want to improve and we’ll help you explore suitable options."
        ctaLabel="Explore Suitable Options"
        to="/contact?service=Products%20%26%20Platforms"
      />
    </>
  );
}
