import type { Metadata } from "next";
import { Outfit, Space_Mono } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-outfit",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
});

export const metadata: Metadata = {
  title: "Workflo — Your Digital Workforce for the Built World",
  description: "Pre-built AI agents for Real Estate, Construction, and Hospitality. No code. No config. Just outcomes.",
  keywords: ["AI agents", "real estate automation", "construction automation", "hospitality automation", "digital workforce", "built world"],
  authors: [{ name: "Workflo" }],
  creator: "Workflo",
  publisher: "Workflo",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://workflo.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Workflo — Your Digital Workforce for the Built World",
    description: "Pre-built AI agents for Real Estate, Construction, and Hospitality. No code. No config. Just outcomes.",
    url: "https://workflo.com",
    siteName: "Workflo",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Workflo — Your Digital Workforce for the Built World",
    description: "Pre-built AI agents for Real Estate, Construction, and Hospitality. No code. No config. Just outcomes.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/icon",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${outfit.variable} ${spaceMono.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}

