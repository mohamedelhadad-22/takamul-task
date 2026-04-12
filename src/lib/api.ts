import { HomepageData, TeamMemberData, ClientData } from "@/types/api";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1337";

export const getImageUrl = (url?: string) => {
  if (!url) return "";
  if (url.startsWith("http")) return url;
  return `${API_URL}${url}`;
};

export async function getHomepageData(
  locale: string,
): Promise<HomepageData | null> {
  const endpoint = `${API_URL}/api/homepage?locale=${locale}&populate[Slider][populate]=*`;

  try {
    const response = await fetch(endpoint, {
      next: { revalidate: 0 },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch Homepage API: ${response.status}`);
    }

    const json = await response.json();

    return (json.data?.attributes || json.data) as HomepageData;
  } catch (error) {
    console.error("Error fetching homepage:", error);
    return null;
  }
}

export async function getTeamsData(locale: string): Promise<TeamMemberData[]> {
  const endpoint = `${API_URL}/api/teams?locale=${locale}&populate=*&pagination[page]=1&pagination[pageSize]=10`;
  try {
    const response = await fetch(endpoint, { next: { revalidate: 3600 } });
    if (!response.ok) return [];
    const Json = await response.json();
    return Json.data.map((item: any) => ({
      id: item.id,
      ...(item.attributes || item),
    })) as TeamMemberData[];
  } catch (error) {
    console.error("Error fetching teams:", error);
    return [];
  }
}

export async function getClientsData(locale: string): Promise<ClientData[]> {
  const endpoint = `${API_URL}/api/clients?locale=${locale}&populate=*`;
  try {
    const response = await fetch(endpoint, { next: { revalidate: 3600 } });
    if (!response.ok) return [];
    const json = await response.json();
    return json.data.map((item: any) => ({
      id: item.id,
      ...(item.attributes || item),
    })) as ClientData[];
  } catch (error) {
    console.error("Error fetching clients:", error);
    return [];
  }
}

export async function subscribeNewsletter(email: string) {
  const endpoint = `${API_URL}/api/subscribers`;
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: { Email: email } }),
    });

    if (response.status === 400 || response.status === 409) {
      return { success: false, isAlreadySubscribed: true };
    }

    if (!response.ok) throw new Error("Failed");
    return { success: true };
  } catch (error) {
    return { success: false, isError: true };
  }
}

export async function getServicesList(
  locale: string,
  page: number = 1,
): Promise<{ data: any[]; meta: any }> {
  const endpoint = `${API_URL}/api/services?locale=${locale}&populate=*&pagination[page]=${page}&pagination[pageSize]=10`;
  try {
    const response = await fetch(endpoint, { next: { revalidate: 3600 } });
    if (!response.ok) return { data: [], meta: null };
    const json = await response.json();
    return {
      data: json.data.map((item: any) => ({
        id: item.id,
        ...(item.attributes || item),
      })),
      meta: json.meta,
    };
  } catch (error) {
    console.error("Error fetching services:", error);
    return { data: [], meta: null };
  }
}

export async function getServiceBySlug(
  locale: string,
  slug: string,
): Promise<any | null> {
  const endpoint = `${API_URL}/api/services?filters[Slug][$eq]=${slug}&locale=${locale}&populate=*`;
  try {
    const response = await fetch(endpoint, { next: { revalidate: 3600 } });
    if (!response.ok) return null;
    const json = await response.json();
    if (!json.data || json.data.length === 0) return null;

    const item = json.data[0];
    return {
      id: item.id,
      ...(item.attributes || item),
    };
  } catch (error) {
    console.error(`Error fetching service ${slug}:`, error);
    return null;
  }
}

import { SearchResult } from "@/types/search";

export async function getGlobalSearch(
  query: string,
  locale: string,
): Promise<SearchResult[]> {
  const results: SearchResult[] = [];
  if (!query) return results;

  const q = encodeURIComponent(query);

  const servicesEndpoint = `${API_URL}/api/services?locale=${locale}&filters[$or][0][Title][$containsi]=${q}&filters[$or][1][Description][$containsi]=${q}`;
  const teamsEndpoint = `${API_URL}/api/teams?locale=${locale}&filters[$or][0][Name][$containsi]=${q}&filters[$or][1][Role][$containsi]=${q}`;

  try {
    const [servicesRes, teamsRes] = await Promise.all([
      fetch(servicesEndpoint, { next: { revalidate: 60 } }),
      fetch(teamsEndpoint, { next: { revalidate: 60 } }),
    ]);

    if (servicesRes.ok) {
      const json = await servicesRes.json();
      if (json.data) {
        json.data.forEach((item: any) => {
          const attr = item.attributes || item;
          results.push({
            id: `service-${item.id}`,
            type: "service",
            title: attr.Title,
            snippet: attr.Description?.substring(0, 120) + "..." || "",
            href: `/${locale}/services/${attr.Slug || item.id}`,
          });
        });
      }
    }

    if (teamsRes.ok) {
      const json = await teamsRes.json();
      if (json.data) {
        json.data.forEach((item: any) => {
          const attr = item.attributes || item;
          results.push({
            id: `team-${item.id}`,
            type: "team",
            title: attr.Name,
            snippet: attr.Role || "",
            href: `/${locale}/services?filter=team`,
          });
        });
      }
    }

    return results;
  } catch (error) {
    console.error("Global search API Error:", error);
    return [];
  }
}
