import { cn } from "@/lib/utils.ts";

// Decorative 3x3 connected-dot motif echoing the Togman logo mark.
const DOTS = [0, 1, 2, 3, 4, 5, 6, 7, 8];

export default function DotGrid({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none grid w-56 grid-cols-3 gap-4", className)}
    >
      {DOTS.map((i) => (
        <div key={i} className="aspect-square rounded-full bg-[#F26A1B]" />
      ))}
    </div>
  );
}
