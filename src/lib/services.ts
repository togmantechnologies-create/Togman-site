import {
  Briefcase,
  LayoutGrid,
  MonitorSmartphone,
  Network,
  type LucideIcon,
} from "lucide-react";

export type Pillar = {
  id: string;
  number: string;
  title: string;
  icon: LucideIcon;
  cardCopy: string;
  cardCta: string;
  headline: string;
  body: string[];
  items: string[];
  offer?: { title: string; description: string };
  cta: { label: string; to: string };
};

export const PILLARS: Pillar[] = [
  {
    id: "digital-solutions",
    number: "01",
    title: "Digital Solutions",
    icon: MonitorSmartphone,
    cardCopy:
      "Build a stronger digital presence and create better digital experiences for your customers and teams. From websites and web applications to mobile experiences and workflow automation, we turn business needs into useful digital tools.",
    cardCta: "Explore Digital Solutions",
    headline: "Create a stronger digital presence.",
    body: [
      "Create a stronger digital presence and turn ideas into useful digital experiences. We design and deliver digital solutions that help organizations communicate, serve customers, support teams and improve workflows.",
    ],
    items: [
      "Digital Product Design & Development (Web platforms, iOS/Android apps, UI/UX prototyping)",
      "API & Systems Integration (Middleware, payment/KYC APIs, ERP & legacy connectors)",
      "Cloud & DevOps Engineering (CI/CD pipelines, Kubernetes, cloud hosting, NOC support)",
      "IoT & Smart Infrastructure (Fleet telematics, smart sensors, hardware-cloud dashboards)",
      "Business Email Setup and Digital Presence (Google, Zoho)",
      "Workflow & Business Process Automation (BPA)",
      "Digital Experience Planning and Consultation",
    ],
    offer: {
      title: "Website, Web Applications and Digital Presence Package",
      description:
        "A structured engagement to assess your needs and plan the right combination of website, application, business email and digital workflow improvements.",
    },
    cta: {
      label: "Discuss a Digital Project",
      to: "/contact?service=Digital%20Solutions",
    },
  },
  {
    id: "it-infrastructure",
    number: "02",
    title: "IT Solutions & Infrastructure",
    icon: Network,
    cardCopy:
      "Build the reliable technology foundation your organization depends on. We support IT consulting, infrastructure deployment, structured cabling, cloud and security solutions, CCTV, access control, smart systems, and solar and inverter backup power.",
    cardCta: "Explore IT Infrastructure",
    headline: "Build a dependable technology foundation.",
    body: [
      "We help organizations assess, plan and deploy technology infrastructure that supports daily work, connectivity, security and continuity.",
    ],
    items: [
      "Digital Transformation",
      "Preemptive Cybersecurity & Zero-Trust Architecture", 
      "Embedded Finance & Payment Infrastructure (BaaS / APIs)", 
      "Agentic AI & Intelligent Process Automation",
      "IT consulting and technology assessments",
      "IT infrastructure planning and deployment",
      "Structured cabling and network infrastructure",
      "Cloud and smart security solutions (CCTV camera & Access control systems)",
      "Backup power (Solar and inverter backup power systems)",
      "Technology installation, configuration and consultation",
    ],
    offer: {
      title: "IT Infrastructure and Technology Assessment",
      description:
        "A practical assessment of your current environment, infrastructure gaps, operational risks and priority improvements—with recommendations aligned to your needs and budget.",
    },
    cta: {
      label: "Request an IT Assessment",
      to: "/contact?service=IT%20Solutions%20%26%20Infrastructure",
    },
  },
  {
    id: "business-consulting",
    number: "03",
    title: "Business Systems & Consulting",
    icon: Briefcase,
    cardCopy:
      "Improve the way your organization works. We help review business processes, strengthen sales and revenue strategies, improve operational efficiency and identify practical opportunities for digital transformation and sustainable growth.",
    cardCta: "Explore Business Consulting",
    headline: "Improve performance by improving how your business works.",
    body: [
      "We help leaders understand operational challenges, strengthen business processes and identify practical ways to improve performance, growth and decision-making.",
    ],
    items: [
      "Global Tech-Talent as a Service (GT-TaaS)",
      "Business process improvement and operational review",
      "Digital transformation strategy",
      "Sales and revenue strategy",
      "Business development and growth strategy",
      "Operational efficiency review",
      "Finance and reporting process review",
      "Logistics and procurement process review",
      "Workflow design and systems improvement",
      "Business advisory and implementation planning",
    ],
    offer: {
      title: "Business Growth and Systems Review",
      description:
        "A structured review of selected areas such as sales, revenue, finance, people and HR, operations, logistics and procurement. The output is a prioritized view of opportunities, gaps and recommended next steps.",
    },
    cta: {
      label: "Book a Business Review",
      to: "/contact?service=Business%20Systems%20%26%20Consulting",
    },
  },
  {
    id: "products-platforms",
    number: "04",
    title: "Products & Platforms",
    icon: LayoutGrid,
    cardCopy:
      "Discover business platforms developed by Togman and solutions available through our product ecosystem. We help organizations explore the right fit for their processes, operating needs and growth ambitions.",
    cardCta: "Explore Our Products",
    headline:
      "Explore platforms that help organizations connect work, information and decisions.",
    body: [
      "Togman develops its own products and works with selected technology partners to make relevant business platforms available to clients. We help prospective customers understand product fit, use cases and the next step for evaluation.",
      "Our portfolio includes TLX, Sledge and TogmanOS, as well as TinERP and selected business and institutional solutions from our product ecosystem. Product status and availability vary; we will confirm the current scope, readiness and commercial terms during discovery.",
    ],
    items: [],
    cta: { label: "Explore Our Products", to: "/products" },
  },
];

// Home card CTAs point to the matching pillar on the Services page, except products.
export function pillarCardHref(pillar: Pillar): string {
  return pillar.id === "products-platforms"
    ? "/products"
    : `/services#${pillar.id}`;
}
