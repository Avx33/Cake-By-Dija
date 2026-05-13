import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cake By Dija | Créations gourmandes pour vos moments uniques",
  description:
    "Découvrez Cake By Dija, pâtisserie artisanale de luxe. Gâteaux de mariage, birthday cakes, engagement cakes et sweet tables personnalisés.",
  keywords: [
    "cake",
    "pâtisserie",
    "gâteau mariage",
    "birthday cake",
    "luxury cake",
    "Cake By Dija",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${playfair.variable} ${inter.variable} h-full`}
    >
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
