import { useCallback, useEffect, useState, type KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { HERO_SLIDES } from "@/lib/images.ts";
import { cn } from "@/lib/utils.ts";

const SLIDE_MS = 10_000;
const EASE = [0.22, 1, 0.36, 1] as const;

const TRUST_POINTS = [
  { value: "4", label: "Integrated service pillars" },
  { value: "15+", label: "Platforms & solutions" },
  { value: "5-step", label: "Proven delivery method" },
] as const;

// Preload every slide so crossfades never flash an empty frame.
function usePreloadImages(srcs: readonly string[]) {
  useEffect(() => {
    srcs.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, [srcs]);
}

const SLIDE_SRCS = HERO_SLIDES.map((s) => s.src);

export default function HeroSlideshow() {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const count = HERO_SLIDES.length;
  usePreloadImages(SLIDE_SRCS);

  const go = useCallback((delta: number) => setIndex((i) => (i + delta + count) % count), [count]);

  useEffect(() => {
    if (userPaused) return;
    const id = window.setTimeout(() => go(1), SLIDE_MS);
    return () => window.clearTimeout(id);
  }, [userPaused, index, go]);

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  };

  const slide = HERO_SLIDES[index];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Togman Technologies highlights"
      onKeyDown={onKeyDown}
      className="relative isolate flex min-h-[calc(100svh-4.5rem)] overflow-hidden bg-black text-white"
    >
      {/* Full-bleed crossfading images with a slow Ken Burns zoom */}
      <AnimatePresence initial={false}>
        <motion.div
          key={slide.src}
          className="absolute inset-0 -z-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 1.6, ease: "easeInOut" }}
        >
          <motion.img
            src={slide.src}
            alt={slide.alt}
            className="h-full w-full object-cover"
            initial={{ scale: reduceMotion ? 1 : 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: reduceMotion ? 0 : SLIDE_MS / 1000 + 1.6, ease: "linear" }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Fade overlays: keep copy readable and blend the image into the page */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-black/45" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-r from-black/90 via-black/55 to-black/10"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-gradient-to-t from-black via-black/60 to-transparent"
      />
      <div
        aria-hidden
        className="absolute -left-40 top-1/3 -z-10 size-[520px] rounded-full bg-[#F26A1B]/25 blur-[140px]"
      />

      <div className="mx-auto flex w-full max-w-7xl flex-col justify-between gap-12 px-5 pt-20 pb-8 lg:px-8 lg:pt-28">
        <div className="max-w-3xl space-y-7">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={slide.title}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${count}: ${slide.eyebrow}`}
              className="space-y-6"
              initial="hidden"
              animate="show"
              exit="exit"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: reduceMotion ? 0 : 0.12 } },
                exit: { opacity: 0, y: reduceMotion ? 0 : -16, transition: { duration: 0.4 } },
              }}
            >
              <motion.p
                variants={revealVariants}
                className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 font-[Manrope] text-xs font-bold tracking-[0.2em] uppercase backdrop-blur-md"
              >
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#F26A1B] opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-[#F26A1B]" />
                </span>
                {slide.eyebrow}
              </motion.p>
              <motion.h1
                variants={revealVariants}
                className="text-5xl font-black tracking-tight text-balance sm:text-6xl lg:text-7xl lg:leading-[1.02]"
              >
                {slide.title}
              </motion.h1>
              <motion.p
                variants={revealVariants}
                className="max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl"
              >
                {slide.copy}
              </motion.p>
            </motion.div>
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <Button
              asChild
              size="xl"
              className="bg-[#F26A1B] text-white shadow-[0_18px_50px_-12px_rgba(242,106,27,0.8)] hover:bg-[#F26A1B]/90"
            >
              <Link to="/contact">
                Book a Free Discovery Call <ArrowRight />
              </Link>
            </Button>
            <Button
              asChild
              size="xl"
              className="border border-white/25 bg-white/10 text-white backdrop-blur-md hover:bg-white/20"
            >
              <Link to="/services">Explore Our Solutions</Link>
            </Button>
          </motion.div>
        </div>

        <div className="space-y-6">
          <motion.dl
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75, ease: EASE }}
            className="grid max-w-3xl grid-cols-3 gap-4 border-t border-white/15 pt-6"
          >
            {TRUST_POINTS.map((t) => (
              <div key={t.label} className="space-y-1">
                <dt className="sr-only">{t.label}</dt>
                <dd className="font-serif text-2xl font-black text-[#F26A1B] md:text-3xl">{t.value}</dd>
                <dd className="text-xs leading-snug text-white/70 md:text-sm">{t.label}</dd>
              </div>
            ))}
          </motion.dl>

          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2" role="tablist" aria-label="Choose a slide">
              {HERO_SLIDES.map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Show slide ${i + 1}: ${s.eyebrow}`}
                  onClick={() => setIndex(i)}
                  className="group flex h-8 cursor-pointer items-center focus-visible:outline-2 focus-visible:outline-[#F26A1B]"
                >
                  <span
                    className={cn(
                      "relative block h-1 overflow-hidden rounded-full bg-white/30 transition-all duration-500",
                      i === index ? "w-16" : "w-6 group-hover:bg-white/60",
                    )}
                  >
                    {i === index && (
                      <motion.span
                        key={`${index}-${userPaused}`}
                        className="absolute inset-y-0 left-0 bg-[#F26A1B]"
                        initial={{ width: userPaused ? "100%" : "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: userPaused ? 0 : SLIDE_MS / 1000, ease: "linear" }}
                      />
                    )}
                  </span>
                </button>
              ))}
              <span className="pl-3 font-serif text-sm font-bold text-white/70 tabular-nums">
                {String(index + 1).padStart(2, "0")}
                <span className="text-white/40"> / {String(count).padStart(2, "0")}</span>
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost-inverse"
                size="icon"
                onClick={() => setUserPaused((p) => !p)}
                aria-label={userPaused ? "Play slideshow" : "Pause slideshow"}
              >
                {userPaused ? <Play /> : <Pause />}
              </Button>
              <Button variant="ghost-inverse" size="icon" onClick={() => go(-1)} aria-label="Previous slide">
                <ChevronLeft />
              </Button>
              <Button variant="ghost-inverse" size="icon" onClick={() => go(1)} aria-label="Next slide">
                <ChevronRight />
              </Button>
            </div>
          </div>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {slide.title}
      </p>
    </section>
  );
}

const revealVariants = {
  hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: EASE } },
};
