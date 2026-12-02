import { Link } from "react-router-dom";
import { Handshake, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { Section, SectionHeading } from "@/components/site/section.tsx";

// Client names and logos are intentionally not shown until public-use permission is confirmed.
export default function ProofArea() {
  return (
    <Section tone="muted" id="clients-partners">
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-5 rounded-xl border bg-card p-8">
          <ShieldCheck className="size-8 text-primary" aria-hidden />
          <SectionHeading title="Our Clients" className="space-y-3 [&_h2]:text-2xl md:[&_h2]:text-3xl" />
          <p className="leading-relaxed text-muted-foreground">
            We work with organizations at different stages—from growing businesses to established
            institutions—seeking to strengthen their digital presence, infrastructure, systems or
            business performance.
          </p>
        </div>
        <div className="space-y-5 rounded-xl border bg-card p-8">
          <Handshake className="size-8 text-primary" aria-hidden />
          <SectionHeading title="Our Partners" className="space-y-3 [&_h2]:text-2xl md:[&_h2]:text-3xl" />
          <p className="leading-relaxed text-muted-foreground">
            We collaborate with product providers, technology specialists and implementation
            partners to help clients access relevant solutions. Our strategic ecosystem includes
            relationships such as DWO and Prunedge, alongside product relationships including
            TinERP.
          </p>
          <Button asChild variant="secondary" size="sm">
            <Link to="/contact?service=Partnership">Explore a Partnership</Link>
          </Button>
        </div>
      </div>
    </Section>
  );
}
