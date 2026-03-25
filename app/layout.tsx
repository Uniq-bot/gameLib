import type { Metadata } from "next";
import { Orbitron, Syne, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { GamesProvider } from "@/hooks/useGamesStore";
import { ToasterProvider } from "@/components/ToasterProvider";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gaming Library Tracker",
  description: "Track your games with a neon gaming library UI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${syne.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-black text-zinc-50">
        <GamesProvider>
          <Navbar />
          <main className="mx-auto flex min-h-[calc(100vh-3.5rem)] max-w-6xl flex-1 flex-col px-4 py-6 md:py-10">
            {children}
          </main>
        </GamesProvider>
        <ToasterProvider />
      </body>
    </html>
  );
}
