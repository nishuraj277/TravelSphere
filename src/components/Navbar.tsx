"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [loggedUser, setLoggedUser] = useState<string | null>(null);

  // Check login status from localStorage on mount and listen to changes
  useEffect(() => {
    const checkUser = () => {
      const user = localStorage.getItem("peacely_logged_user");
      setLoggedUser(user);
    };

    checkUser();

    // Listen to storage changes across tabs/components
    window.addEventListener("storage", checkUser);
    return () => {
      window.removeEventListener("storage", checkUser);
    };
  }, [pathname]);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Destinations", href: "/destinations" },
    { name: "Hotels", href: "/hotels" },
    { name: "Travellers", href: "/travellers" },
    { name: "Help", href: "/help" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 w-full p-0 m-0">
      <div className="flex w-full items-center justify-between rounded-none border-b border-white/10 bg-[#0F172A]/20 px-8 py-4 backdrop-blur-md">
        {/* ================= Logo ================= */}
        <Link href="/" className="group">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="TravelPeacely Logo"
              width={48}
              height={48}
              className="h-10 w-10 rounded-full object-contain"
              priority
            />
            <div className="leading-none">
              <h1 className="text-[24px] font-bold tracking-tight text-white">
                Travel
                <span className="text-[#38BDF8]">Peacely</span>
              </h1>
              <p className="mt-1 text-[9px] uppercase tracking-[0.35em] text-[#F8FAFC]/75">
                Explore Peacefully
              </p>
            </div>
          </div>
        </Link>

        {/* ================= Navigation ================= */}
        <div className="flex items-center gap-6">
          {navItems.map((item) => {
            const active =
              item.href === "/community"
                ? pathname.startsWith("/community") || pathname.startsWith("/c-")
                : pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 text-[15px] font-medium transition-all duration-200 ${
                  active
                    ? "text-white font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:rounded-full after:bg-[#38BDF8]"
                    : "text-[#F8FAFC]/85 hover:text-white"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>

        {/* ================= Auth Section (Sign In OR Profile Avatar) ================= */}
        <div>
          {loggedUser ? (
            <button
              onClick={() => router.push("/profile")}
              className="flex items-center gap-2 bg-[#0284C7]/20 border border-[#38BDF8]/40 hover:border-[#38BDF8] px-3 py-1.5 rounded-full text-white transition-all duration-200 cursor-pointer shadow-md"
            >
              <div className="w-8 h-8 rounded-full bg-[#0284C7] flex items-center justify-center font-bold text-white text-sm shadow-sm">
                {loggedUser.charAt(0).toUpperCase()}
              </div>
              <span className="text-xs font-medium max-w-30 truncate hidden sm:inline">
                {loggedUser}
              </span>
            </button>
          ) : (
            <Link
              href="/login-signin/signin"
              className="rounded-lg bg-[#0284C7] px-6 py-2.5 text-[15px] font-semibold text-white shadow-[0_4px_14px_rgba(2,132,199,0.35)] transition-all duration-200 hover:bg-[#38BDF8] hover:text-[#0F172A]"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}