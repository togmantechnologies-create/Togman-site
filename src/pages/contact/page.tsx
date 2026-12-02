import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { usePageMeta } from "@/hooks/use-page-meta.ts";
import { CONTACT } from "@/lib/site.ts";
import PageHero from "@/components/site/page-hero.tsx";
import { PAGE_IMAGES } from "@/lib/images.ts";
import { Section } from "@/components/site/section.tsx";
import SocialLinks from "@/components/site/social-links.tsx";
import ContactForm from "./_components/contact-form.tsx";

const DETAILS = [
  { icon: MapPin, label: "Location", value: CONTACT.location },
  { icon: Phone, label: "Phone", value: CONTACT.phone, href: CONTACT.phoneHref },
  { icon: Mail, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: Globe, label: "Website", value: CONTACT.website, href: CONTACT.websiteHref },
] as const;

export default function ContactPage() {
  usePageMeta(
    "Contact Togman Technologies | Abuja, Nigeria",
    "Tell us about your organization and the challenge you’re trying to solve. Togman Technologies, Abuja, Nigeria.",
  );

  return (
    <>
      <PageHero
        eyebrow="Contact"
        image={PAGE_IMAGES.contact}
        title="Let’s solve something meaningful."
        intro="Tell us about your organization, your goals and the challenge you’re trying to solve. Whether you need a digital solution, IT infrastructure, business consulting or a product platform, we’ll help you identify a practical next step."
      />
      <Section className="pt-14 lg:pt-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.8fr] lg:gap-14">
          <aside className="h-fit space-y-6 rounded-xl bg-black p-8 text-white lg:sticky lg:top-24">
            <h2 className="text-xl font-extrabold">{CONTACT.company}</h2>
            <ul className="space-y-5">
              {DETAILS.map(({ icon: Icon, label, value, ...rest }) => {
                const href = "href" in rest ? rest.href : undefined;
                return (
                  <li key={label} className="flex items-start gap-4">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#F26A1B]/15 text-[#F26A1B]">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold tracking-widest text-white/50 uppercase">{label}</p>
                      {href ? (
                        <a href={href} className="cursor-pointer break-all font-medium hover:text-[#F26A1B]">
                          {value}
                        </a>
                      ) : (
                        <p className="font-medium">{value}</p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="space-y-3 border-t border-white/10 pt-6">
              <p className="text-xs font-bold tracking-widest text-white/50 uppercase">Follow us</p>
              <SocialLinks />
            </div>
          </aside>
          <ContactForm />
        </div>
      </Section>
    </>
  );
}
