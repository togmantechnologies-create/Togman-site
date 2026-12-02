export type Product = {
  id: string;
  name: string;
  fullName?: string;
  ownership: "Togman platform" | "Partner-enabled platform";
  status: string;
  statusTone: "development" | "discovery";
  paragraphs: string[];
  links?: { label: string; href: string }[];
  cta: { label: string; to: string };
};

const contactFor = (product: string) =>
  `/contact?service=Products%20%26%20Platforms&product=${encodeURIComponent(product)}`;

export const FEATURED_PRODUCTS: Product[] = [
  {
    id: "tlx",
    name: "TLX",
    fullName: "Togman Talent Exchange",
    ownership: "Togman platform",
    status: "Scope confirmed during discovery",
    statusTone: "discovery",
    paragraphs: [
      "TLX is a talent platform designed to help startups and enterprise organizations around the world access high-quality African technology talent, while creating opportunities for African professionals to work with global organizations.",
      "The goal is to make global talent access more effective by connecting organizations with vetted African professionals across relevant technology skill areas.",
      "Status: Product and service scope to be confirmed during discovery.",
    ],
    cta: { label: "Explore TLX", to: contactFor("TLX") },
  },
  {
    id: "sledge",
    name: "Sledge",
    ownership: "Togman platform",
    status: "In development",
    statusTone: "development",
    paragraphs: [
      "Sledge is a developing business operations and financial visibility platform concept for African SMEs. Its strategic direction is to help businesses organize transaction information, improve visibility into business performance and support more structured financial and compliance workflows.",
      "Status: In development. Specific available features, integrations and launch timing must be confirmed before making a purchase commitment.",
    ],
    cta: { label: "Discuss Sledge", to: contactFor("Sledge") },
  },
  {
    id: "togmanos",
    name: "TogmanOS",
    ownership: "Togman platform",
    status: "In development / Product roadmap",
    statusTone: "development",
    paragraphs: [
      "TogmanOS is Togman’s developing business operating system initiative, designed to organize information, workflows and operational processes. The longer-term direction is to support adaptable operating environments for different types of organizations.",
      "Status: In development / phased roadmap. Current capabilities and deployment options to be confirmed.",
    ],
    cta: { label: "Discuss TogmanOS", to: contactFor("TogmanOS") },
  },
  {
    id: "tinerp",
    name: "TinERP",
    ownership: "Partner-enabled platform",
    status: "Discovery via the TinERP team",
    statusTone: "discovery",
    paragraphs: [
      "TinERP is a business platform presented around bringing key organizational functions into one place, including HR & Payroll, Finance, Procurement, Projects, Reporting and Administration. Its core proposition is a shared set of records that can help reduce repeated data entry across connected workflows.",
      "For businesses and NGOs in Nigeria. Product discovery, demonstrations and onboarding are handled by the TinERP team. Current pricing, implementation scope and available features are confirmed during discovery.",
    ],
    links: [
      { label: "tinerp.io", href: "https://tinerp.io" },
      { label: "hello@tinerp.io", href: "mailto:hello@tinerp.io" },
    ],
    cta: {
      label: "Request a TinERP Introduction",
      to: contactFor("TinERP"),
    },
  },
];

export const PORTFOLIO_PRODUCTS = [
  { name: "HrPay", description: "Human Resource and Payroll Management Solution." },
  { name: "Prowoks", description: "Electronic Document Management Solution." },
  { name: "BIMS", description: "Biometric Identity Management Solution." },
  { name: "BiTams", description: "Biometric Time and Attendance Management Solution." },
  { name: "iProkure", description: "Electronic Procurement Solution." },
  { name: "IMS", description: "Infrastructure Monitoring Solution." },
  { name: "VTS", description: "Vehicle Tracking Solution." },
  { name: "BMS", description: "Beneficiary Management System." },
  { name: "Total Metrics", description: "Monitoring and Evaluation Solution." },
  { name: "ABEMS", description: "Automated Budget and Expenditure Management System." },
  { name: "PollEasy", description: "Election Management System." },
] as const;
