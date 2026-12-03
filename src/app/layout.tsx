import type { Metadata } from "next";
import { Nunito, Pixelify_Sans } from "next/font/google";
import { profile } from "@/content/portfolio";
import "./globals.css";

// Display: pixel letterforms, the "designer's desk / screen" voice of the page.
const pixel = Pixelify_Sans({
  variable: "--font-pixel",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

// Body: rounded, friendly sans that sits well next to the pixel display.
const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const fullName = `${profile.firstName} ${profile.lastName}`;

export const metadata: Metadata = {
  title: `${fullName} — Portfolio ${profile.year}`,
  description: `${fullName} : ${profile.roles.join(", ")}.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${pixel.variable} ${nunito.variable} antialiased`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
