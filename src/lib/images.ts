// Curated Unsplash photography used across the site. Sized via URL params for fast loading.
const unsplash = (id: string, width = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`;

export type SiteImage = { src: string; alt: string };

export const HERO_SLIDES = [
  {
    src: unsplash("1451187580459-43490279c0fa", 2400),
    alt: "Planet Earth from space with glowing city lights and global network connections",
    eyebrow: "Global Technology Consulting",
    title: "Connecting your organization to what’s next.",
    copy: "Strategy, systems and technology—brought together to help businesses and institutions compete with confidence.",
  },
  {
    src: unsplash("1558494949-ef010cbdcc31", 2400),
    alt: "Rows of networked servers and structured cabling inside a data centre",
    eyebrow: "IT Solutions & Infrastructure",
    title: "Infrastructure that never lets you down.",
    copy: "Networks, cloud, security, CCTV, access control and backup power—designed, deployed and supported end to end.",
  },
  {
    src: unsplash("1605379399843-5870eea9b74e", 2400),
    alt: "Software engineer building a web application across multiple monitors",
    eyebrow: "Digital Solutions",
    title: "Digital products your customers love to use.",
    copy: "Websites, web and mobile applications and automated workflows that turn business needs into growth.",
  },
  {
    src: unsplash("1758691736483-5f600b509962", 2400),
    alt: "Consultant presenting business performance charts to a leadership team",
    eyebrow: "Business Systems & Consulting",
    title: "Smarter systems. Measurable results.",
    copy: "Process improvement, revenue strategy and digital transformation built around how your organization really works.",
  },
] as const;

export const PAGE_IMAGES = {
  about: {
    src: unsplash("1573164574511-73c773193279", 2000),
    alt: "A diverse team collaborating around laptops in a bright office",
  },
  services: {
    src: unsplash("1762163516269-3c143e04175c", 2000),
    alt: "Server rack with glowing status lights inside a data centre",
  },
  products: {
    src: unsplash("1551288049-bebda4e38f71", 2000),
    alt: "Performance analytics dashboard displayed on a laptop",
  },
  executives: {
    src: unsplash("1769740333462-9a63bfa914bc", 2000),
    alt: "Leadership team meeting around a conference table",
  },
  projects: {
    src: unsplash("1581092919535-7146ff1a590b", 2000),
    alt: "Engineer working on technology hardware in a workshop",
  },
  contact: {
    src: unsplash("1521791136064-7986c2920216", 2000),
    alt: "Two professionals shaking hands to start a partnership",
  },
} satisfies Record<string, SiteImage>;

export const HOME_IMAGES = {
  approach: {
    src: unsplash("1653566031486-dc4ead13a35d", 1600),
    alt: "Team of professionals working together on laptops around a table",
  },
  why: {
    src: unsplash("1531482615713-2afd69097998", 1400),
    alt: "Two colleagues reviewing work together on a monitor",
  },
  partners: {
    src: unsplash("1752159400890-d906038f1b35", 1400),
    alt: "Business partners shaking hands in agreement",
  },
  cta: {
    src: unsplash("1634176866089-b633f4aec882", 2000),
    alt: "Earth at night seen from space",
  },
} satisfies Record<string, SiteImage>;

export const PILLAR_IMAGES: Record<string, SiteImage> = {
  "digital-solutions": {
    src: unsplash("1614741118887-7a4ee193a5fa", 1200),
    alt: "Laptop and monitor showing application code",
  },
  "it-infrastructure": {
    src: unsplash("1594915440248-1e419eba6611", 1200),
    alt: "Fibre optic cables connected to a network switch",
  },
  "business-consulting": {
    src: unsplash("1758691736545-5c33b6255dca", 1200),
    alt: "Consultant presenting a growth chart to an audience",
  },
  "products-platforms": {
    src: unsplash("1460925895917-afdab827c52f", 1200),
    alt: "Business software dashboard on a laptop",
  },
};
