"use client";

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import { usePathname } from "next/navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  
  // Yahan un pages ki list rakhein jahan Navbar DIKHANA hai
  const allowedPaths = [
    "/",
    "/travellers",
    "/destinations",
    "/help",
    "/travellers/t-Alerts",
    "/travellers/t-Bookmarks",
    "/travellers/t-Communities",
    "/travellers/t-Feed",
    "/travellers/t-Itineraries",
    "/travellers/t-Messages",
    "/travellers/t-Profile",
    "/hotels",
  ];

  // Check karein kya current path allowed list mein hai ya nahi
  const showNavbar = allowedPaths.includes(pathname || "");

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">

        {showNavbar && (
          <>
            {/* Fixed Navbar */}
            <div className="fixed top-0 left-0 right-0 z-50">
              <Navbar />
            </div>
            {/* Navbar ke barabar height ka spacer taaki content hide na ho */}
            <div className="h-[77px]" />
          </>
        )}

        <main>
          {children}
        </main>

      </body>
    </html>
  );
}