import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://techstreamgroup.com"),
  title: {
    default: "Techstream Group — Engineering Excellence Across Industries",
    template: "%s | Techstream Group",
  },
  description:
    "Techstream Group delivers world-class chocolate processing equipment and heavy industrial machinery, engineered in India and trusted across 30+ countries.",
  keywords: [
    "chocolate processing equipment",
    "industrial machinery",
    "engineering India",
    "confectionery equipment",
    "heavy machinery manufacturer",
    "chocolate tempering machine",
    "industrial conveyor",
  ],
  authors: [{ name: "Techstream Group", url: "https://techstreamgroup.com" }],
  creator: "Techstream Group",
  publisher: "Techstream Group",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://techstreamgroup.com",
    siteName: "Techstream Group",
    title: "Techstream Group — Engineering Excellence Across Industries",
    description:
      "World-class chocolate processing and industrial machinery solutions, engineered in India and trusted across 30+ countries.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Techstream Group",
    description:
      "World-class chocolate processing and industrial machinery solutions, engineered in India and trusted across 30+ countries.",
    site: "@TechstreamGroup",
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
  alternates: {
    canonical: "https://techstreamgroup.com",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
