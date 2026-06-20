import type { Metadata, Viewport } from "next";
import { Playfair_Display, Golos_Text, Sacramento } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const golos = Golos_Text({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  variable: "--font-golos",
  display: "swap",
});

const sacramento = Sacramento({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-sacramento",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lora's Sushi — Skopje",
  description: "Lora's Sushi — first ghost kitchen in Skopje.",
};

export const viewport: Viewport = {
  themeColor: "#E6D2AC",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="mk"
      className={`${playfair.variable} ${golos.variable} ${sacramento.variable}`}
    >
      <body className="bg-sand text-ink antialiased">{children}</body>
    </html>
  );
}
