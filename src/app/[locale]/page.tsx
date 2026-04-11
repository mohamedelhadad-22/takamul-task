import { useTranslations } from "next-intl";

export default function HomePage() {
  const t = useTranslations("Navbar");

  return (
    <div>
      {/* Temporary Hero Section to showcase Navbar */}
      <section
        className="relative h-screen flex items-center justify-center"
        style={{
          backgroundImage:
            "url('/assets/43dec344438e46d54ce4c7044facbd2f7368c3ad.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Dark brown overlay filter */}
        <div className="absolute inset-0 bg-[#3D2517]/75" />

        <div className="relative z-10 text-center px-6">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            IO TECH
          </h1>
          <p className="text-white/60 text-lg max-w-xl mx-auto">
            Professional Legal & Consulting Services
          </p>
          <button className="mt-8 px-8 py-3 border border-white/30 rounded-full text-white text-sm font-medium hover:bg-white/10 transition-all duration-200">
            Read more
          </button>
        </div>
      </section>

      {/* Spacer section */}
      <section className="h-screen bg-surface-dark flex items-center justify-center">
        <p className="text-white/30 text-lg">More content coming soon</p>
      </section>
    </div>
  );
}
