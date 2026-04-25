import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Yasyn Nait Edderhem | Full-stack Engineer & 1337 Student",
  description: "Portfolio of Yasyn Nait Edderhem (oldvibe), a Full-stack Engineer specializing in scalable solutions, low-level systems, and modern web technologies.",
  keywords: ["Full-stack Developer", "1337 School", "42 Network", "Next.js", "C++", "Unix", "Software Engineer"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
