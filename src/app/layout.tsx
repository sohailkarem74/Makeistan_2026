import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import FloatingContactButton from "@/components/FloatingContactButton";
import { CartProvider } from "@/components/CartProvider";
import { Analytics } from "@vercel/analytics/next";

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  variable: "--font-inter",
  weight: "400 500",
});

const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk-latin.woff2",
  variable: "--font-space-grotesk",
  weight: "600 700",
});

const geistMono = localFont({
  src: "./fonts/geist-mono-latin.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: {
    default: "Makeistan",
    template: "%s | Makeistan",
  },
  description:
    "A collective of educators, engineers, and makers helping young people turn curiosity into the confidence to build meaningful solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${geistMono.variable} bg-background text-foreground antialiased font-sans`}
      >
        <CartProvider>{children}</CartProvider>
        <FloatingContactButton />
        <Analytics />
      </body>
    </html>
  );
}
