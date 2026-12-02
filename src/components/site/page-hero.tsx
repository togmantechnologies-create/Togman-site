import type { ReactNode } from "react";
import { motion } from "motion/react";
import type { SiteImage } from "@/lib/images.ts";
import DotGrid from "./dot-grid.tsx";
import { Eyebrow } from "./section.tsx";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  image?: SiteImage;
};

const EASE = [0.22, 1, 0.36, 1] as const;

export default function PageHero({ eyebrow, title, intro, image }: PageHeroProps) {
  if (!image) {
    return (
      <section className="relative overflow-hidden border-b bg-background">
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]"
        />
        <DotGrid className="absolute -right-12 top-10 hidden w-64 opacity-90 md:grid" />
        <HeroCopy eyebrow={eyebrow} title={title} intro={intro} />
      </section>
    );
  }

  return (
    <section className="relative isolate overflow-hidden bg-black text-white">
      <motion.img
        src={image.src}
        alt={image.alt}
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.6, ease: EASE }}
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-black/50" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-r from-black/95 via-black/65 to-black/10"
      />
      <div
        aria-hidden
        className="absolute -left-32 top-1/2 -z-10 size-[420px] -translate-y-1/2 rounded-full bg-[#F26A1B]/20 blur-[120px]"
      />
      <HeroCopy eyebrow={eyebrow} title={title} intro={intro} onImage />
    </section>
  );
}

function HeroCopy({
  eyebrow,
  title,
  intro,
  onImage,
}: Omit<PageHeroProps, "image"> & { onImage?: boolean }) {
  return (
    <div className="relative mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-36">
      <div className="max-w-3xl space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <Eyebrow className={onImage ? "text-[#F26A1B]" : undefined}>{eyebrow}</Eyebrow>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
          className="text-4xl font-black tracking-tight text-balance md:text-5xl lg:text-6xl lg:leading-[1.05]"
        >
          {title}
        </motion.h1>
        {intro && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
            className={
              onImage
                ? "max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl"
                : "max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl"
            }
          >
            {intro}
          </motion.p>
        )}
      </div>
    </div>
  );
}
