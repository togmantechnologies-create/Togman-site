import {
  FacebookLogo,
  InstagramLogo,
  LinkedinLogo,
  XLogo,
  type Icon,
} from "@phosphor-icons/react";
import { SOCIAL_LINKS, type SocialId } from "@/lib/site.ts";
import { cn } from "@/lib/utils.ts";

const ICONS: Record<SocialId, Icon> = {
  facebook: FacebookLogo,
  x: XLogo,
  instagram: InstagramLogo,
  linkedin: LinkedinLogo,
};

type SocialLinksProps = {
  className?: string;
  /** "dark" for black backgrounds (footer), "light" for regular page surfaces */
  tone?: "dark" | "light";
};

export default function SocialLinks({ className, tone = "dark" }: SocialLinksProps) {
  return (
    <ul className={cn("flex items-center gap-3", className)}>
      {SOCIAL_LINKS.map((social) => {
        const IconComponent = ICONS[social.id];
        return (
          <li key={social.id}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Togman Technologies on ${social.label}`}
              title={`${social.label}: ${social.handle}`}
              className={cn(
                "flex size-10 cursor-pointer items-center justify-center rounded-full border transition-all hover:-translate-y-0.5 hover:border-[#F26A1B] hover:bg-[#F26A1B] hover:text-white",
                tone === "dark"
                  ? "border-white/20 text-white/80"
                  : "border-border bg-card text-foreground",
              )}
            >
              <IconComponent className="size-5" weight="fill" aria-hidden />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
