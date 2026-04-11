export interface NavLink {
  key: string;
  href: string;
  hasDropdown?: boolean;
}

export interface ServiceItem {
  key: string;
  slug: string;
}

export interface ServiceColumn {
  items: ServiceItem[];
}
