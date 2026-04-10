import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { Inter, Cairo } from "next/font/google";
import "./globals.css";

// Font configuration
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const cairo = Cairo({ subsets: ["arabic"], variable: "--font-cairo" });

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const messages = await getMessages();

  const direction = locale === "ar" ? "rtl" : "ltr";

  return (
    <html
      lang={locale}
      dir={direction}
      className={`${inter.variable} ${cairo.variable}`}
    >
      <body
        className={`bg-white text-black antialiased ${locale === "ar" ? "font-cairo" : "font-inter"}`}
      >
        <NextIntlClientProvider messages={messages}>
          <div className="flex min-h-screen flex-col">
            <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur">
              Navbar
            </header>

            <main className="flex-grow">{children}</main>

            <footer className="bg-primary-dark text-white">Footer</footer>
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
