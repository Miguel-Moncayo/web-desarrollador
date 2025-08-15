import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portafolio Desarrollador Web",
  description: "Plantilla moderna en Next.js optimizada para mostrar proyectos, habilidades y experiencia profesional. Construida con TypeScript, Tailwind CSS y shadcn/ui.",
  keywords: ["desarrollador web", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "portafolio", "React"],
  authors: [{ name: "Miguel Moncayo" }],
  openGraph: {
  title: "Portafolio Desarrollador Web",
    description: "AI-powered development with modern React stack",
  url: "https://miguelmoncayo.dev",
  siteName: "Portafolio Desarrollador Web",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  title: "Portafolio Desarrollador Web",
    description: "AI-powered development with modern React stack",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
