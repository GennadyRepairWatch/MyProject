import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import CallButton from "@/components/CallButton/CallButton";
import ReactQueryProvider from "@/providers/ReactQueryProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic"], 
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "cyrillic"],
});

const SITE_URL = "https://www.watch-repair.com.ua";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "Ремонт часов в Харькове — Швейцарские, советские, наручные | Gennady Service",
    template: "%s"
  },

  description: "Профессиональный ремонт всех видов часов в Харькове: швейцарские, японские, советские, механические и кварцевые. Репассаж, полировка, гарантия мастера.",
  
  keywords: [
    "ремонт часов Харьков", 
    "мастерская часов Харьков", 
    "ремонт швейцарских часов Харьков", 
    "ремонт советских часов Харьков",
    "ремонт механических часов",
    "ремонт кварцевых часов",
    "замена батарейки в часах Харьков",
    "замена стекла в часах",
    "Rolex Харьков", 
    "репассаж часов",
    "ремонт часов с кукушкой Харьков",
    "ремонт напольных часов Харьков",
    "ремонт настенных часов Харьков"
  ],
  authors: [{ name: "Gennady" }],
  creator: "Gennady Service",
  

  alternates: {
    canonical: "/",
  },


  openGraph: {
    type: "website",
    locale: "ru_UA",
    url: "/",
    title: "Gennady Service — Профессиональный ремонт часов в Харькове",
    description: "Ремонт любых часов: от советской классики до швейцарских хронографов. Вернем вашим часам идеальный ход! Проверьте статус заказа онлайн.",
    siteName: "Gennady Service",
    images: [
      {
        url: "/og-image.jpg", 
        width: 1200,
        height: 630,
        alt: "Мастерская по ремонту часов Gennady Service в Харькове",
      },
    ],
  },


  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    
    <html lang="ru">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ReactQueryProvider>
          <Header />
            {children}

            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "LocalBusiness", 
                  "name": "Gennady Service - Ремонт часов",
                  "image": `${SITE_URL}/og-image.jpg`,
                  "description": "Мастерская по ремонту швейцарских, советских и японских наручных часов, а также напольных, настенных часов и часов с кукушкой в Харькове. Принимаем заказы со всей Украины по почте.",
                  "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "Полтавский Шлях, 31, офис 311",
                    "addressLocality": "Харьков",
                    "addressRegion": "Харьковская область",
                    "addressCountry": "UA"
                  },
                  "url": SITE_URL,
                  "telephone": "+380970754094",
                  "email": "watchrepair.requests@gmail.com",
                  "areaServed": "UA",
                  "openingHoursSpecification": [
                    {
                      "@type": "OpeningHoursSpecification",
                      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                      "opens": "12:00",
                      "closes": "18:00"
                    }
                  ],
                  "sameAs": [
                    "https://www.instagram.com/kharkov_watchrepair",
                    "https://t.me/GennadiyB1981"
                  ]
                }),
              }}
            />
          <Footer />
          <CallButton />
        </ReactQueryProvider>
      </body>
    </html>
  );
}