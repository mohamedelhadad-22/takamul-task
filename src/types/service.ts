export interface ServiceItemType {
  id: string | number;
  titleKey: string;
  link: string;
}

export type ServiceFilterType = "team" | "services";

export interface ServiceDetailsBlock {
  heading?: string;
  bullets?: string[];
}

export interface ServiceDetailsSection {
  title?: string;
  blocks?: ServiceDetailsBlock[];
}

export interface ServiceDetailsData {
  id: string | number;
  title: string;
  headerIntro?: string;
  sections?: ServiceDetailsSection[];
  footerIntro?: string;
}
