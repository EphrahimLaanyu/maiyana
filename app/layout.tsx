import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const display = Cormorant_Garamond({ subsets: ["latin"], variable: "--font-display", weight: ["400", "500", "600"] });
const sans = Manrope({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  metadataBase: new URL("https://mayianasamburu.com"),
  title: { default: "Mayiana Samburu | Private Villa & Sanctuary Accommodation", template: "%s | Mayiana Samburu" },
  description: "An exclusive private villa and Airbnb accommodation in Samburu, Northern Kenya. Offering quiet luxury, panoramic verandas, modern comfort, and an unhurried savanna stay.",
  keywords: ["Mayiana Samburu", "Mayiana Villa", "Samburu Airbnb", "Samburu private accommodation", "luxury villa Samburu", "Kenya safari stay"],
  openGraph: {
    title: "Mayiana Samburu | Private Villa & Accommodation",
    description: "Your private architectural home in the northern Kenyan savanna. Complete privacy, modern amenities, and breathtaking horizons.",
    url: "https://mayianasamburu.com",
    siteName: "Mayiana Samburu",
    images: [
      {
        url: "/images/mayiana-hero-exterior.jpg",
        width: 1200,
        height: 800,
        alt: "Mayiana Villa exterior in Samburu",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${sans.variable}`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
