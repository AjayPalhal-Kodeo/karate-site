"use client";

import type { Metadata } from "next";
import "./globals.css";

import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { usePathname } from "next/navigation";

 const metadata: Metadata = {
  title: "Karate Academy - Professional Martial Arts Training & Classes",
  description:
    "Join our world-class karate academy for professional training, classes, and martial arts education. Book your session today and start your karate journey.",
  keywords: "karate, martial arts, training, classes, academy, dojo, self-defense",
  authors: [{ name: "Karate Academy" }],
  openGraph: {
    title: "Karate Academy - Professional Martial Arts Training",
    description:
      "Join our world-class karate academy for professional training and classes.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // Hide navbar/footer only on login
  const hideLayout = pathname === "/login";

  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50">
        {!hideLayout && <Navbar />}
        <main>{children}</main>
        {!hideLayout && <Footer />}
      </body>
    </html>
  );
}
