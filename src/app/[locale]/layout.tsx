import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { Inter, Cairo } from "next/font/google";
import StoreProvider from "@/providers/StoreProvider";
import Navbar from "@/components/layout/Navbar";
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
        className={`antialiased ${locale === "ar" ? "font-cairo" : "font-inter"}`}
      >
        <StoreProvider>
          <NextIntlClientProvider messages={messages}>
            <div className="flex min-h-screen flex-col">
              {/* Navbar is self-positioned (fixed + sticky on scroll) */}
              <Navbar />

              <main className="flex-grow">{children}</main>

              <footer className="bg-primary-dark text-white p-8">Footer</footer>
            </div>
          </NextIntlClientProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
