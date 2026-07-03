import type { Metadata } from "next";
import {
  Space_Grotesk,
  IBM_Plex_Mono,
  Oxanium,
} from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-mono",
});

const oxanium = Oxanium({
  subsets: ["latin"],
  variable: "--font-oxanium",
});

export const metadata: Metadata = {
  title: "hehe.",
  description: "Tiny experiments for bored humans.",
  icons: {
    icon: "favicon.ico",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${
        
        spaceGrotesk.variable} ${plexMono.variable} ${oxanium.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}