import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Javier Trader | Trader, Inversor y Gestor de Capital",
    template: "%s | Javier Trader",
  },
  description:
    "Javier Trader es trader, inversor y gestor de capital en El Salvador. Estrategias de trading, inversion de capital y sala operativa con enfoque profesional.",
  keywords: [
    "Javier Trader",
    "trader",
    "inversor",
    "gestor de capital",
    "trading",
    "inversion de capital",
    "sala operativa",
    "gestion de riesgo",
    "analisis tecnico",
    "forex",
    "indices",
    "oro",
    "WhatsApp",
    "El Salvador",
  ],
  authors: [{ name: "Javier Trader" }],
  creator: "Javier Trader",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Javier Trader | Trader, Inversor y Gestor de Capital",
    description:
      "Trader, inversor y gestor de capital con enfoque en trading profesional, inversion de capital y acompanamiento operativo.",
    type: "website",
    locale: "es_SV",
    siteName: "Javier Trader",
  },
  twitter: {
    card: "summary_large_image",
    title: "Javier Trader | Trader, Inversor y Gestor de Capital",
    description:
      "Landing premium para trader, inversor y gestor de capital.",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
