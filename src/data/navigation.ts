import type { NavLink, ServiceColumn } from "@/types/navigation";

export const NAV_LINKS: NavLink[] = [
  { key: "home", href: "/" },
  { key: "aboutUs", href: "#" },
  { key: "services", href: "#", hasDropdown: true },
  { key: "blog", href: "#" },
  { key: "ourTeam", href: "/services" },
  { key: "contactUs", href: "#" },
];

export const SERVICE_COLUMNS: ServiceColumn[] = [
  {
    items: [
      { key: "legalConsultation", slug: "legal-consultation" },
      { key: "foreignInvestment", slug: "foreign-investment" },
      { key: "contracts", slug: "contracts" },
      { key: "notarization", slug: "notarization" },
      { key: "insurance", slug: "insurance" },
    ],
  },
  {
    items: [
      { key: "litigationDefense", slug: "litigation-defense" },
      { key: "banksFinancial", slug: "banks-financial" },
      { key: "corporateGovernance", slug: "corporate-governance" },
      { key: "companiesLiquidation", slug: "companies-liquidation" },
      { key: "internalRegulations", slug: "internal-regulations" },
    ],
  },
  {
    items: [
      { key: "companiesInstitutions", slug: "companies-institutions" },
      { key: "arbitration", slug: "arbitration" },
      { key: "intellectualProperty", slug: "intellectual-property" },
      { key: "corporateRestructuring", slug: "corporate-restructuring" },
    ],
  },
  {
    items: [
      { key: "establishingCompanies", slug: "establishing-companies" },
      { key: "commercialAgencies", slug: "commercial-agencies" },
      { key: "supportingVision", slug: "supporting-vision-2030" },
      { key: "estates", slug: "estates" },
    ],
  },
];
