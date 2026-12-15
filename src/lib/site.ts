const configuredSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.praxis-digital-gemacht.de";
const parsedSiteUrl = new URL(configuredSiteUrl);

if (parsedSiteUrl.hostname === "praxis-digital-gemacht.de") {
  parsedSiteUrl.hostname = "www.praxis-digital-gemacht.de";
}

export const site = {
  name: "Praxis digital gemacht",
  parent: "Studio Fi",
  /** Studio Fi's German homepage, linked from the footer ("ein Angebot von Studio Fi"). */
  parentUrl: "https://www.studio-fi.com/de",
  city: "Lage",
  url: parsedSiteUrl.toString().replace(/\/$/, ""),
  tagline: "Ihre Praxis, digital gemacht.",
  email: "fi@studio-fi.com",
  phone: "+49 157 51053590",
  phoneHref: "tel:+4915751053590",
  whatsappHref: "https://wa.me/4915751053590",
  replyTime: "innerhalb von 24 Stunden",
  description:
    "Websites für Heilmittelpraxen: gut lesbar, mit Vorlesefunktion und Terminanfrage. Studio Fi aus Lage richtet auch E-Rechnung und mehr für Ihre Praxis ein.",
} as const;

export type NavItem = { href: string; label: string; description?: string };

export const professionNav: NavItem[] = [
  {
    href: "/ergotherapie",
    label: "Ergotherapie",
    description: "Websites für Ergotherapie-Praxen",
  },
  {
    href: "/logopaedie",
    label: "Logopädie",
    description: "Websites für Logopädie-Praxen",
  },
  {
    href: "/physiotherapie",
    label: "Physiotherapie",
    description: "Websites für Physiotherapie-Praxen",
  },
  {
    href: "/podologie",
    label: "Podologie",
    description: "Websites für Podologie-Praxen",
  },
];

export const mainNav: NavItem[] = [
  { href: "/pakete", label: "Pakete" },
  { href: "/e-rechnung", label: "E-Rechnung" },
  { href: "/barrierefreiheit", label: "Barrierefreiheit" },
  { href: "/ratgeber", label: "Ratgeber" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "Fragen" },
];

export const legalNav: NavItem[] = [
  { href: "/impressum", label: "Impressum" },
  { href: "/datenschutz", label: "Datenschutz" },
  {
    href: "/barrierefreiheitserklaerung",
    label: "Erklärung zur Barrierefreiheit",
  },
];
