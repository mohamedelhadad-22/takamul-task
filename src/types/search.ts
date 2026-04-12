export interface SearchResult {
  id: string;
  type: "service" | "team" | "news" | "page";
  title: string;
  snippet: string;
  href: string;
}
