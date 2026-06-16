import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vemburaj-konar.vercel.app"),
  title: "Vemburaj Konar — Portfolio",
  description:
    "Personal portfolio of Vemburaj Konar, an AI and Data Science graduate with experience in sports analysis, operations leadership, and data-driven problem solving.",
  openGraph: {
    title: "Vemburaj Konar — Portfolio",
    description:
      "Explore Vemburaj Konar's education, experience, skills, and interests.",
    images: ["/vk-og.svg"],
    type: "website",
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
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
