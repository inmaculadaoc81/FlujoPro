import ChatFatima from "@/components/ChatFatima";
import AvisoCookies from "@/components/AvisoCookies";
import type { Metadata } from "next";
import Script from "next/script";
import { Inter_Tight, Geist_Mono, Instrument_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";
import "./agentes.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Movimiento from "@/components/anim/Movimiento";
import FlotanteWhatsApp from "@/components/layout/FlotanteWhatsApp";
import JsonLd from "@/components/seo/JsonLd";
import { getAllPosts } from "@/lib/blog";
import { BUSINESS, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";

const inter = Inter_Tight({
  variable: "--font-inter",
  subsets: ["latin"],
});

const mono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const texto = Instrument_Sans({ variable: "--font-texto", subsets: ["latin"] });
const display = Instrument_Serif({ variable: "--font-display", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: { canonical: "./" },
  twitter: { card: "summary_large_image", images: ["/og-compartir.png"] },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "es_ES",
    type: "website",
    images: [{ url: "/og-compartir.png", width: 1200, height: 630, alt: "FlujoPro: agentes de llamadas con IA para empresas" }],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${mono.variable} ${texto.variable} ${display.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col text-[#26272c]">
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-HLCQMYWSQL"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-HLCQMYWSQL');
          `}
        </Script>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            name: BUSINESS.name,
            url: BUSINESS.url,
            description: SITE_DESCRIPTION,
            email: BUSINESS.email,
            telephone: BUSINESS.telephone,
            address: { "@type": "PostalAddress", ...BUSINESS.address },
            areaServed: "ES",
          }}
        />
        <Movimiento>
          <Header showBlog={(await getAllPosts()).length > 0} />
          {children}
          <Footer />
          <FlotanteWhatsApp />
          <ChatFatima />
          <AvisoCookies />
        </Movimiento>
      </body>
    </html>
  );
}
