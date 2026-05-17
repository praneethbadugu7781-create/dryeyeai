import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/providers/AppProviders";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AIChatbot } from "@/components/chatbot/AIChatbot";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

export const metadata: Metadata = {
  title: "DryEye AI | Smart Dry Eye Screening",
  description:
    "AI-powered early dry eye detection with intelligent lifestyle analysis and personalized eye health recommendations.",
  keywords: ["dry eye", "eye health", "AI screening", "digital eye strain"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased bg-void text-white`}>
        <AppProviders>
          <Navbar />
          <main className="relative min-h-screen">{children}</main>
          <Footer />
          <AIChatbot />
        </AppProviders>
      </body>
    </html>
  );
}
