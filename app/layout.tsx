import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Chatbot from "@/app/components/chatbot/Chatbot";
import ClickCombo from "@/app/components/ui/ClickCombo";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Samir Elkasar | Full Stack Software Engineer",
  description: "Full Stack Engineer with a frontend focus, building high-performance web applications with thoughtful motion design and premium user experiences.",
  keywords: ["Samir Elkasar", "Full Stack Engineer", "Frontend Engineer", "React Developer", "Next.js", "Portfolio", "Web Design"],
  authors: [{ name: "Samir Elkasar" }],
  creator: "Samir Elkasar",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning className={`${inter.variable} antialiased selection:bg-primary/30`}>
        {/* <PlanetsBackground /> */}
        <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
          <div className="absolute inset-0 bg-noise opacity-[0.04]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(167,139,250,0.06),transparent_40%)] dark:bg-[radial-gradient(circle_at_40%_20%,rgba(45,212,163,0.06),transparent_40%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(167,139,250,0.05),transparent_40%)] dark:bg-[radial-gradient(circle_at_80%_80%,rgba(45,212,163,0.05),transparent_40%)]" />
        </div>
        {children}
        <Chatbot />
        <ClickCombo />
      </body>
    </html>
  );
}
