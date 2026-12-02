import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { type Pillar, pillarCardHref } from "@/lib/services.ts";

export default function ServiceCard({ pillar }: { pillar: Pillar }) {
  const Icon = pillar.icon;
  return (
    <Link
      to={pillarCardHref(pillar)}
      className="group relative flex h-full cursor-pointer flex-col gap-5 overflow-hidden rounded-xl border bg-card p-7 transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_20px_50px_-20px_rgba(242,106,27,0.35)]"
    >
      <div className="flex items-start justify-between">
        <span className="flex size-12 items-center justify-center rounded-lg bg-accent text-primary">
          <Icon className="size-6" aria-hidden />
        </span>
        <span className="font-serif text-sm font-bold text-muted-foreground/60">
          {pillar.number}
        </span>
      </div>
      <h3 className="text-xl font-bold tracking-tight">{pillar.title}</h3>
      <p className="flex-1 text-[15px] leading-relaxed text-muted-foreground">
        {pillar.cardCopy}
      </p>
      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
        {pillar.cardCta}
        <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
      <span
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100"
      />
    </Link>
  );
}
