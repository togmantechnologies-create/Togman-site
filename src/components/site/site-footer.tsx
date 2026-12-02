import { Link } from "react-router-dom";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { BRAND_LINE, CONTACT, FOOTER_DESCRIPTION, NAV_LINKS } from "@/lib/site.ts";
import Logo from "./logo.tsx";
import DotGrid from "./dot-grid.tsx";
import SocialLinks from "./social-links.tsx";

export default function SiteFooter() {
  const contactItems = [
    { icon: MapPin, label: `${CONTACT.company}, ${CONTACT.location}` },
    { icon: Phone, label: CONTACT.phone, href: CONTACT.phoneHref },
    { icon: Mail, label: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { icon: Globe, label: CONTACT.website, href: CONTACT.websiteHref },
  ];

  return (
    <footer className="relative overflow-hidden bg-black text-white">
      <DotGrid className="absolute -right-10 -top-10 opacity-20" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[1.4fr_1fr_1.2fr] lg:px-8">
        <div className="space-y-5">
          <Logo tone="dark" className="h-11" />
          <p className="font-serif text-xl font-bold">{BRAND_LINE}</p>
          <p className="max-w-md text-sm leading-relaxed text-white/65">
            {FOOTER_DESCRIPTION}
          </p>
          <SocialLinks className="pt-2" />
        </div>

        <nav aria-label="Footer" className="space-y-4">
          <h2 className="text-xs font-bold tracking-[0.2em] text-[#F26A1B] uppercase">
            Explore
          </h2>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 lg:grid-cols-1">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="cursor-pointer text-sm text-white/75 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-4">
          <h2 className="text-xs font-bold tracking-[0.2em] text-[#F26A1B] uppercase">
            Contact
          </h2>
          <ul className="space-y-3">
            {contactItems.map(({ icon: Icon, label, href }) => (
              <li key={label} className="flex items-start gap-3 text-sm text-white/75">
                <Icon className="mt-0.5 size-4 shrink-0 text-[#F26A1B]" aria-hidden />
                {href ? (
                  <a href={href} className="cursor-pointer break-all hover:text-white">
                    {label}
                  </a>
                ) : (
                  <span>{label}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <p className="mx-auto max-w-7xl px-5 py-6 text-xs text-white/50 lg:px-8">
          © {new Date().getFullYear()} Togman Technologies Ltd. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
