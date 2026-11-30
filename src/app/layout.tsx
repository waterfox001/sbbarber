import type { Metadata } from "next";
import {
  Barlow_Condensed,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000",
  ),
  title: "Sávio Barbearia | Messejana · Fortaleza — Corte, Barba e Assinatura",
  description:
    "Sávio Barbearia em Messejana, Fortaleza. Nota 5,0 com 495 avaliações no Google, clube de assinatura CashBarber, corte, barba e atendimento de excelência.",
  icons: {
    icon: "/assets/aistudio/image_25492cc4.png",
  },
  openGraph: {
    title: "Sávio Barbearia | Messejana · Fortaleza",
    description:
      "Nota 5,0 com 495 avaliações no Google. Av. Frei Cirilo, 4000 - Lj 05, Messejana. Agendamento e clube de assinatura.",
    type: "website",
    images: ["/assets/aistudio/image_a238afca.png"],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`scroll-smooth ${barlowCondensed.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#0C0908] text-[#F3ECE2] antialiased selection:bg-[#D49548] selection:text-[#0C0908]">
        {children}
      </body>
    </html>
  );
}
