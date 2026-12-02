import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import DotGrid from "./dot-grid.tsx";

type CtaBannerProps = {
  title: string;
  body?: string;
  ctaLabel: string;
  to?: string;
};

export default function CtaBanner({ title, body, ctaLabel, to = "/contact" }: CtaBannerProps) {
  return (
    <section className="px-5 py-20 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl bg-black px-8 py-14 text-white md:px-14 md:py-20">
        <DotGrid className="absolute -bottom-16 -right-8 w-72 opacity-90" />
        <div
          aria-hidden
          className="absolute inset-y-0 left-0 w-1.5 bg-[#F26A1B]"
        />
        <div className="relative max-w-2xl space-y-6">
          <h2 className="text-3xl font-extrabold tracking-tight text-balance md:text-4xl">
            {title}
          </h2>
          {body && <p className="text-lg leading-relaxed text-white/70">{body}</p>}
          <Button asChild size="xl" className="bg-[#F26A1B] text-white hover:bg-[#F26A1B]/90">
            <Link to={to}>
              {ctaLabel}
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
