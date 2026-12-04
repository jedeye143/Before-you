import type { Metadata, Viewport } from "next";
import { Geist, Playfair_Display } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Before You → After You",
  description:
    "Step inside a quiet room, turn your sound on, and scroll slowly.",
  openGraph: {
    title: "Before You → After You",
    description:
      "Step inside a quiet room, turn your sound on, and scroll slowly.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Before You → After You",
    description:
      "Step inside a quiet room, turn your sound on, and scroll slowly.",
  },
};

export const viewport: Viewport = {
  themeColor: "#111214",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${playfairDisplay.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased selection:bg-[#e8c5b8]/30 selection:text-[#2b2623]">
        {children}
      </body>
    </html>
  );
}
