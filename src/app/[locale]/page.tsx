import { useTranslations } from "next-intl";

export default function HomePage() {
  const t = useTranslations("Navbar");

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold">{t("home")}</h1>
      <p>This is a test for English / Arabic Routing</p>
      <p>{t("services")}</p>
    </div>
  );
}
