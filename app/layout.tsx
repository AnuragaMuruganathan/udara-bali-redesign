import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const forum = localFont({
  src: "../public/fonts/Forum-Regular.woff2",
  variable: "--font-forum",
  weight: "400",
  style: "normal",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Udara Bali | Yoga, Wellness & Sound Healing in Seseh",
  description: "An oceanfront yoga and wellness resort in Seseh, Bali. Explore rooms, retreat packages, yoga, sound healing, spa, dining and Sunday Festival.",
  icons: { icon: "/images/logo.svg" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f3f6f4",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={forum.variable}>
      <body>{children}</body>
    </html>
  );
}
