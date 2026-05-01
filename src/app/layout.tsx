import type { Metadata } from "next";
import { Barlow_Condensed, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Tríade Automação | Soluções Industriais de Processo",
  description:
    "Especialistas em serviços e soluções de automação e controle para a indústria de processo: química, alimentícia, petroquímica, mineração e siderurgia.",
  keywords: "automação industrial, controle de processos, DCS, PLC, instrumentação, HAZOP, SIS",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${barlowCondensed.variable} ${sourceSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
