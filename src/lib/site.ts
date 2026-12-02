export const CONTACT = {
  company: "Togman Technologies Ltd",
  location: "Abuja, Nigeria",
  phone: "+234 813 193 0740",
  phoneHref: "tel:+2348131930740",
  email: "hello@togmantech.com.ng",
  website: "www.togmantech.com.ng",
  websiteHref: "https://www.togmantech.com.ng",
} as const;

export const SOCIAL_LINKS = [
  {
    id: "facebook",
    label: "Facebook",
    handle: "togmantechnologies",
    href: "https://www.facebook.com/togmantechnologies",
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@_togman_tech",
    href: "https://www.instagram.com/_togman_tech/",
  },
  { id: "x", label: "X (Twitter)", handle: "@togmantech", href: "https://www.x.com/togmantech" },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "Togman Technologies Ltd",
    href: "https://www.linkedin.com/company/togman-technologies-ltd",
  },
] as const;

export type SocialId = (typeof SOCIAL_LINKS)[number]["id"];

export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Products", to: "/products" },
  { label: "Meet the Executives", to: "/executives" },
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
] as const;

export const BRAND_LINE = "People. Systems. Technology.";
export const FOOTER_DESCRIPTION =
  "Togman Technologies helps businesses and institutions solve operational challenges through digital solutions, IT infrastructure, connected business systems and strategic consulting.";
