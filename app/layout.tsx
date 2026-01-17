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
  title: "John Doe | Full Stack Developer & Creative Coder",
  description: "CS nerd crafting beautiful web experiences with modern tech. Passionate about clean code, animations, and solving complex problems.",
  keywords: ["web developer", "full stack", "react", "next.js", "typescript", "gsap", "portfolio"],
  authors: [{ name: "John Doe" }],
  openGraph: {
    title: "John Doe | Full Stack Developer",
    description: "CS nerd crafting beautiful web experiences with modern tech",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
