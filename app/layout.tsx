import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dermisio | Advanced Skin Care",
  description: "Dedicated to radiant, healthy skin.",

    icons: {
      icon: [
        { url: "/the-skin-talk-clinic.png", sizes: "any" },
        { url: "/the-skin-talk-clinic.png", sizes: "16x16", type: "image/png" },
        { url: "/the-skin-talk-clinic.png", sizes: "32x32", type: "image/png" },
      ],
      apple: [
        { url: "/the-skin-talk-clinic.png", sizes: "180x180", type: "image/png" },
      ],
      other: [
        { rel: "icon", url: "/the-skin-talk-clinic.png", sizes: "192x192", type: "image/png" },
        { rel: "icon", url: "/the-skin-talk-clinic.png", sizes: "512x512", type: "image/png" },
      ],
    },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
