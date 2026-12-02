import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge.tsx";
import { Button } from "@/components/ui/button.tsx";
import type { Product } from "@/lib/products.ts";
import { cn } from "@/lib/utils.ts";

type ProductCardProps = {
  product: Product;
  compact?: boolean;
};

export default function ProductCard({ product, compact }: ProductCardProps) {
  // Compact (home preview) shows only the first paragraph.
  const paragraphs = compact ? product.paragraphs.slice(0, 1) : product.paragraphs;
  return (
    <article
      id={product.id}
      className="flex h-full scroll-mt-24 flex-col gap-5 rounded-xl border bg-card p-7"
    >
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="secondary" className="font-semibold">
          {product.ownership}
        </Badge>
        <Badge
          className={cn(
            "font-semibold",
            product.statusTone === "development"
              ? "border-primary/30 bg-accent text-accent-foreground"
              : "border-border bg-transparent text-muted-foreground",
          )}
        >
          {product.status}
        </Badge>
      </div>
      <div className="space-y-1">
        <h3 className="text-2xl font-black tracking-tight">{product.name}</h3>
        {product.fullName && (
          <p className="font-[Manrope] text-sm font-semibold text-muted-foreground uppercase tracking-wider">
            {product.fullName}
          </p>
        )}
      </div>
      <div className="flex-1 space-y-3 text-[15px] leading-relaxed text-muted-foreground">
        {paragraphs.map((p) => (
          <p key={p} className={cn(p.startsWith("Status:") && "text-sm italic")}>
            {p}
          </p>
        ))}
      </div>
      {!compact && product.links && (
        <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
          {product.links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="inline-flex cursor-pointer items-center gap-1 font-medium text-primary hover:underline"
              >
                {l.label}
                {l.href.startsWith("http") && <ExternalLink className="size-3.5" />}
              </a>
            </li>
          ))}
        </ul>
      )}
      <Button asChild variant={compact ? "secondary" : "default"} className="self-start">
        <Link to={compact ? `/products#${product.id}` : product.cta.to}>
          {compact ? `Learn about ${product.name}` : product.cta.label}
          <ArrowRight />
        </Link>
      </Button>
    </article>
  );
}
