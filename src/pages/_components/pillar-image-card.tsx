import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { type Pillar, pillarCardHref } from "@/lib/services.ts";
import { PILLAR_IMAGES } from "@/lib/images.ts";

// Tall image card for the home page service pillars.
export default function PillarImageCard({ pillar }: { pillar: Pillar }) {
  const Icon = pillar.icon;
  const image = PILLAR_IMAGES[pillar.id];
  return (
    <Link
      to={pillarCardHref(pillar)}
      className="group relative flex h-[440px] cursor-pointer flex-col justify-end overflow-hidden rounded-2xl bg-black text-white"
    >
      {image && (
        <img
          src={image.src}
          alt={image.alt}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-70 transition-all duration-700 group-hover:scale-110 group-hover:opacity-50"
        />
      )}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/5" />
      <span className="absolute top-6 left-6 flex size-12 items-center justify-center rounded-xl bg-[#F26A1B] text-white shadow-lg">
        <Icon className="size-6" aria-hidden />
      </span>
      <span className="absolute top-7 right-6 font-serif text-sm font-bold text-white/60">
        {pillar.number}
      </span>
      <div className="relative space-y-3 p-6">
        <h3 className="text-2xl font-bold tracking-tight">{pillar.title}</h3>
        <p className="line-clamp-3 text-sm leading-relaxed text-white/75 transition-all duration-500 group-hover:line-clamp-none">
          {pillar.cardCopy}
        </p>
        <span className="inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-[#F26A1B]">
          {pillar.cardCta}
          <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
      <span
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-[#F26A1B] transition-transform duration-500 group-hover:scale-x-100"
      />
    </Link>
  );
}
