import type { Metadata } from "next";
import { Inter } from "next/font/google";

import { Providers } from "./providers";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: { default: "Zing", template: "%s | Zing" },
  description:
    "Zing is a real-time chat app for friends and family. Message one person or the whole group, share photos, and see who is online.",
  keywords: ["instant messaging", "chat", "photos", "friends", "family"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
