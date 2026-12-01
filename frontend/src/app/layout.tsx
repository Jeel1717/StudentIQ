import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/AppShell";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "StudentIQ — Student Academic Analytics Portal",
  description:
    "Modern EdTech analytics portal for Student Performance Prediction Using Machine Learning Algorithms.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} h-full`}>
      <body className="min-h-full bg-[#EAF1E9] text-[#252A27] antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
