import { cn } from "@/lib/utils";

type LogoProps = {
  // "auto" swaps by color scheme; "dark" forces the white logo for black surfaces.
  tone?: "auto" | "dark";
  className?: string;
};

export default function Logo({ tone = "auto", className }: LogoProps) {
  const alt = "Togman Technologies — Intelligence. Innovation. Impact.";
  if (tone === "dark") {
    return (
      <img
        src="/brand/logo-dark.png"
        alt={alt}
        className={cn("h-10 w-auto", className)}
      />
    );
  }
  return (
    <>
      <img
        src="/brand/logo-light.png"
        alt={alt}
        className={cn("h-10 w-auto dark:hidden", className)}
      />
      <img
        src="/brand/logo-dark.png"
        alt={alt}
        className={cn("hidden h-10 w-auto dark:block", className)}
      />
    </>
  );
}
