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
      { key: "legalConsultation", slug: "legal-consultation-services" },
      { key: "foreignInvestment", slug: "" },
      { key: "contracts", slug: "" },
      { key: "notarization", slug: "" },
      { key: "insurance", slug: "" },
    ],
  },
  {
    items: [
      { key: "litigationDefense", slug: "" },
      { key: "banksFinancial", slug: "" },
      { key: "corporateGovernance", slug: "" },
      { key: "companiesLiquidation", slug: "" },
      { key: "internalRegulations", slug: "" },
    ],
  },
  {
    items: [
      { key: "companiesInstitutions", slug: "" },
      { key: "arbitration", slug: "" },
      { key: "intellectualProperty", slug: "" },
      { key: "corporateRestructuring", slug: "" },
    ],
  },
  {
    items: [
      { key: "corporateContracts", slug: "corporate-contracts-and-supply-chain-law" },
      { key: "commercialAgencies", slug: "" },
      { key: "supportingVision", slug: "" },
      { key: "estates", slug: "" },
    ],
  },
];
