import HeroSection from "@/components/home/HeroSection";
import OurTeamSection from "@/components/home/OurTeamSection";

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <OurTeamSection />

      {/* Spacer section */}
      <section className="min-h-screen bg-surface-dark flex items-center justify-center">
        <p className="text-white/30 text-lg">More content coming soon</p>
      </section>
    </div>
  );
}
