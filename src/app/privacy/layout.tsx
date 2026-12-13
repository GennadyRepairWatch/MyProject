import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Политика конфиденциальности и условия сервиса | Gennady Service Харьков",
  description: "Политика конфиденциальности и условия сервиса мастерской Gennady Service в Харькове: приём и диагностика часов, сроки, гарантия, контакты.",
  keywords: [
    "адрес ремонт часов Харьков", 
    "телефон мастера по часам Харьков", 
    "где починить часы в Харькове",
    "гарантия на ремонт часов", 
    "ремонт часов центр Харьков"
  ],
  alternates: { canonical: "/privacy" },
  openGraph: {
    url: "/privacy",
    title: "Условия сервиса мастерской Gennady Service в Харькове",
    description: "Свяжитесь с нами для бесплатной консультации. Узнайте график работы, адрес и условия гарантийного обслуживания часов.",
    type: "website",
    locale: "ru_UA",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  }
};

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}