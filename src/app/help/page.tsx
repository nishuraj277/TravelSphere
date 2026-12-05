"use client";

import { useState } from "react";
import {
  Search,
  Mail,
  MessageSquare,
  PhoneCall,
  ChevronDown,
  ChevronUp,
  ArrowRight,
} from "lucide-react";

const faqs = [
  {
    question: "How do I book an itinerary or travel package?",
    answer:
      "You can explore verified traveller itineraries or curated destinations on our platform, click on the details, and use the booking or download option to plan your journey seamlessly.",
  },
  {
    question: "Are the travellers and guides verified?",
    answer:
      "Yes! All pro explorers and guides on TravelPeacely go through a strict verification process to ensure high trust scores and reliable community ratings.",
  },
  {
    question: "How do real-time weather and road alerts work?",
    answer:
      "Our real-time alerts pull live updates regarding weather changes, roadblocks, and safety advisories across mountain passes and major travel routes in India.",
  },
  {
    question: "Can I customize my trip preferences?",
    answer:
      "Absolutely. Use our 'Plan Your Trip' feature on the home dashboard to filter by destination, budget range, transport mode, and trip type.",
  },
];

export default function HelpPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState("");

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-[#030914] px-4 py-12 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-12">
        {/* Header Section */}
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">
            Support Center
          </p>
          <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
            How Can We Help You,{" "}
            <span className="bg-linear-to-r from-cyan-400 to-sky-500 bg-clip-text text-transparent">
              Traveler?
            </span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-xs text-slate-300 sm:text-sm">
            Find answers to common questions about your journeys, itineraries, community guidelines, or reach out to our support team directly.
          </p>

          {/* Search Bar */}
          <div className="relative mx-auto mt-6 max-w-xl">
            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for answers, bookings, or tips..."
              className="h-14 w-full rounded-2xl border border-white/10 bg-[#07111f]/90 pl-12 pr-5 text-sm text-white placeholder-slate-400 outline-none backdrop-blur-xl transition focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/10"
            />
          </div>
        </div>

        {/* Quick Contact Cards */}
        <div className="grid gap-5 sm:grid-cols-3">
          <div className="rounded-3xl border border-white/8 bg-[#07111f]/80 p-6 text-center backdrop-blur-xl transition hover:border-cyan-400/30">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-400">
              <MessageSquare size={22} />
            </div>
            <h3 className="text-sm font-bold text-white">Live Chat</h3>
            <p className="mt-1 text-xs text-slate-400">
              Chat with our travel assistant 24/7
            </p>
            <button className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:underline">
              Start Chat <ArrowRight size={14} />
            </button>
          </div>

          <div className="rounded-3xl border border-white/8 bg-[#07111f]/80 p-6 text-center backdrop-blur-xl transition hover:border-cyan-400/30">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-400/30 bg-blue-500/10 text-blue-400">
              <Mail size={22} />
            </div>
            <h3 className="text-sm font-bold text-white">Email Support</h3>
            <p className="mt-1 text-xs text-slate-400">support@travelpeacely.com</p>
            <button className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:underline">
              Send Email <ArrowRight size={14} />
            </button>
          </div>

          <div className="rounded-3xl border border-white/8 bg-[#07111f]/80 p-6 text-center backdrop-blur-xl transition hover:border-cyan-400/30">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-500/10 text-emerald-400">
              <PhoneCall size={22} />
            </div>
            <h3 className="text-sm font-bold text-white">Helpline</h3>
            <p className="mt-1 text-xs text-slate-400">+91 (800) 123-PEACE</p>
            <button className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:underline">
              Call Now <ArrowRight size={14} />
            </button>
          </div>
        </div>

        {/* FAQs Section */}
        <div className="rounded-3xl border border-white/8 bg-[#07111f]/80 p-6 backdrop-blur-xl sm:p-8">
          <h2 className="mb-6 text-xl font-bold text-white">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  className="overflow-hidden rounded-2xl border border-white/6 bg-white/2 transition"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="flex w-full items-center justify-between p-4 text-left text-xs font-bold text-white transition hover:text-cyan-400 sm:text-sm"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? (
                      <ChevronUp size={18} className="shrink-0 text-cyan-400" />
                    ) : (
                      <ChevronDown size={18} className="shrink-0 text-slate-400" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="border-t border-white/6 bg-black/20 p-4 text-xs leading-relaxed text-slate-300">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Contact Form Section */}
        <div className="rounded-3xl border border-white/8 bg-[#07111f]/80 p-6 backdrop-blur-xl sm:p-8">
          <h2 className="mb-2 text-xl font-bold text-white">
            Still Have Questions? Send Us a Message
          </h2>
          <p className="mb-6 text-xs text-slate-400">
            Fill out the form below and our travel support team will get back to you within 24 hours.
          </p>

          <form className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                placeholder="Your Name"
                className="h-12 w-full rounded-xl border border-white/10 bg-white/3 px-4 text-xs text-white placeholder-slate-400 outline-none transition focus:border-cyan-400/50"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="h-12 w-full rounded-xl border border-white/10 bg-white/3 px-4 text-xs text-white placeholder-slate-400 outline-none transition focus:border-cyan-400/50"
              />
            </div>
            <textarea
              rows={5}
              placeholder="How can we assist you with your journey?"
              className="w-full resize-none rounded-xl border border-white/10 bg-white/3 p-4 text-xs text-white placeholder-slate-400 outline-none transition focus:border-cyan-400/50"
            />
            <button
              type="submit"
              className="rounded-xl bg-linear-to-r from-blue-600 to-cyan-500 px-6 py-3 text-xs font-bold text-white shadow-lg shadow-cyan-500/20 transition hover:opacity-90"
            >
              Submit Request
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}