import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from '@clerk/nextjs';
import { ConvexProvider } from "convex/react";
import { convex } from "@/lib/convex";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Meeting Cost Calculator",
  description: "Track and optimize your meeting costs with real-time calculations",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={`${inter.className} antialiased`}>
          <ConvexProvider client={convex}>
            {children}
          </ConvexProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
