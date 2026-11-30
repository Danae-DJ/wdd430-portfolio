import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Suspense } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: 'Danae De la Cruz | Project Portfolio',
    template: '%s | Danae De la Cruz',
  },
  description:
    'A portfolio of software development projects by Danae De la Cruz.',
  metadataBase: new URL('https://wdd430-portfolio-henna.vercel.app'),
};

export default function RootLayout({
      children,
    }: {
      children: React.ReactNode;
    }) {
      return (
        <html lang="en">
          <body>
            <Suspense fallback={<header className="bg-blue-600 py-4 text-white shadow-md" />}>
              <Header />
            </Suspense>
            {children}
            <Footer />
          </body>
        </html>
      );
}
