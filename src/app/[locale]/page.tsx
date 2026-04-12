import { getHomepageData, getImageUrl, getTeamsData, getClientsData } from "@/lib/api";

import HeroSection from "@/components/home/HeroSection";
import OurTeamSection from "@/components/home/OurTeamSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  
  const [data, teams, clients] = await Promise.all([
    getHomepageData(locale),
    getTeamsData(locale),
    getClientsData(locale)
  ]);

  if (!data) {
    return (
      <div className="p-20 text-center">
        Failed to load content. Please check server.
      </div>
    );
  }

  return (
    <div>
      <HeroSection slides={data.Slider} />
      <OurTeamSection teams={teams} />
      <TestimonialsSection 
        testimonials={clients} 
        title={data.TestimonialsTitle} 
        subtitle={data.TestimonialsDescription} 
      />
    </div>
  );
}
