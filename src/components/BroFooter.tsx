import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
} from "lucide-react";

export default function BroFooter() {
  return (
    <footer className="relative border-t border-cyan-500/20 bg-[#020b17] text-white overflow-hidden">
      {/* Background Glow Elements for Premium Look */}
      <div className="pointer-events-none absolute -left-40 top-0 h-72 w-72 rounded-full bg-cyan-500/5 blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-72 w-72 rounded-full bg-blue-600/5 blur-[100px]" />

      <div className="relative mx-auto max-w-[1550px] px-6 py-8 lg:px-10">
        
        {/* Main Grid Structure with Balanced Spacing */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 lg:gap-6 items-center">
          
          {/* Brand & Description Column (Span 5) */}
          <div className="space-y-3.5 md:col-span-5 lg:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-500/40 bg-[#080d13] shadow-lg shadow-amber-500/5">
                <span className="font-serif text-[18px] font-bold tracking-tight text-amber-400">
                  TP
                </span>
              </div>
              <div className="leading-tight">
                <h2 className="text-[22px] font-black tracking-tight text-white">
                  Travel
                  <span className="bg-gradient-to-r from-cyan-400 to-sky-500 bg-clip-text text-transparent">
                    Peacely
                  </span>
                </h2>
                <p className="text-[8px] font-bold uppercase tracking-[3px] text-slate-400">
                  EXPLORE PEACEFULLY
                </p>
              </div>
            </div>

            <p className="max-w-md text-xs leading-relaxed text-slate-300">
              Discover amazing destinations, find the perfect stays and plan unforgettable journeys across India — all in one peaceful travel platform.
            </p>

            {/* Social Links with Premium Hover Effects */}
            <div className="flex items-center gap-2.5 pt-1">
              {[
                { label: "Facebook", icon: "f" },
                { label: "Instagram", icon: "ig" },
                { label: "X", icon: "𝕏" },
                { label: "LinkedIn", icon: "in" },
              ].map((social, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={social.label}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-400 hover:scale-105"
                >
                  <span className="text-[11px] font-bold">{social.icon}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Spacer Column for Desktop Balance (Span 1) */}
          <div className="hidden lg:block lg:col-span-1" />

          {/* Quick Links / Company Column (Span 3) */}
          <div className="space-y-3 md:col-span-3 lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">
              Company
            </h3>
            <ul className="space-y-2">
              {[
                { name: "Destinations", href: "/destinations" },
                { name: "Hotels", href: "/hotels" },
                { name: "Travellers", href: "/travellers" },
                { name: "Help Center", href: "/help" },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-xs font-medium text-slate-300 transition-all duration-200 hover:text-cyan-400"
                  >
                    <span className="transition-transform duration-200 group-hover:translate-x-1">
                      {item.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get in Touch / Contact Column (Span 3) */}
          <div className="space-y-3 md:col-span-4 lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">
              Get in Touch
            </h3>
            
            <div className="space-y-2.5">
              <div className="flex items-center gap-3">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-cyan-400/20 bg-cyan-400/5 text-cyan-400">
                  <Mail size={14} />
                </div>
                <div>
                  <p className="text-[9px] uppercase font-semibold text-slate-400">Email Us</p>
                  <p className="text-[11px] font-medium text-white">support@travelpeacely.com</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-cyan-400/20 bg-cyan-400/5 text-cyan-400">
                  <Phone size={14} />
                </div>
                <div>
                  <p className="text-[9px] uppercase font-semibold text-slate-400">Call Us</p>
                  <p className="text-[11px] font-medium text-white">+91 98765 43210</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-cyan-400/20 bg-cyan-400/5 text-cyan-400">
                  <MapPin size={14} />
                </div>
                <div>
                  <p className="text-[9px] uppercase font-semibold text-slate-400">Location</p>
                  <p className="text-[11px] font-medium text-white">New Delhi, India</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar Section */}
        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] text-slate-400">
            © 2026 TravelPeacely. All Rights Reserved.
          </p>

          <div className="flex items-center gap-5">
            <Link
              href="/privacy"
              className="text-[11px] text-slate-400 transition hover:text-cyan-400"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-[11px] text-slate-400 transition hover:text-cyan-400"
            >
              Terms & Conditions
            </Link>
            <Link
              href="/help"
              className="text-[11px] text-slate-400 transition hover:text-cyan-400"
            >
              Help
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}