import type { Metadata } from "next";
import { Bebas_Neue, Figtree } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { WhatsappFloatingButton } from "@/components/whatsapp/whatsapp-floating-button";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Banda Fotografica Talagante | Revelado, impresion y productos fotograficos",
  description:
    "Servicios fotograficos profesionales en Talagante: fotos carnet, visa, revelado, digitalizacion, impresion, restauracion y productos fotograficos.",
  openGraph: {
    title: "Banda Fotografica Talagante | Revelado, impresion y productos fotograficos",
    description:
      "Servicios fotograficos profesionales en Talagante: fotos carnet, visa, revelado, digitalizacion, impresion, restauracion y productos fotograficos.",
    siteName: "Banda Fotografica Talagante",
    locale: "es_CL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${figtree.variable} ${bebasNeue.variable}`}>
      <body>
        <div className="flex min-h-screen flex-col bg-background">
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
        <WhatsappFloatingButton />
      </body>
    </html>
  );
}
