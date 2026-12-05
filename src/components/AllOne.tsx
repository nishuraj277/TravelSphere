'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Sparkles,
  Flame,
  MapPin,
  Plus,
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  ChevronRight,
  ArrowRight,
  Users,
  Compass,
  Globe,
  Star,
  Hotel,
  Bed,
  Palmtree,
  Utensils,
  ShieldCheck,
  Lock,
  Headphones,
  Percent,
  Search,
  Clock,
} from 'lucide-react';

export default function TravelDashboard() {
  const [activeTab, setActiveTab] = useState('For You');
  const [searchDestination, setSearchDestination] = useState('');

  const posts = [
    {
      name: 'Ananya Sharma',
      location: 'Ladakh, India • 2h ago',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
      caption: "The sunrise at Pangong Lake is something words can't describe. Pure magic! ✨\nGrateful for these moments, these mountains and this beautiful world. 🏔️💙",
      image: 'https://images.unsplash.com/photo-1581793745862-99fde7bb73d2?auto=format&fit=crop&q=80&w=1200',
      place: 'Pangong Lake | Ladakh',
      likes: '1.2K',
      comments: '48',
    },
    {
      name: 'Rahul Verma',
      location: 'Manali, Himachal • 5h ago',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
      caption: 'Chasing snow-capped peaks and winding roads. Solitude hits different up here in the Himalayas! 🌲🏍️',
      image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&q=80&w=1200',
      place: 'Rohtang Pass | Manali',
      likes: '840',
      comments: '32',
    },
    {
      name: 'Neha Singh',
      location: 'Rishikesh, Uttarakhand • 1d ago',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150',
      caption: 'Evening Ganga Aarti at Triveni Ghat. The chants, the lamps, and the peaceful breeze create absolute heaven. 🕯️✨',
      image: 'https://images.unsplash.com/photo-1594970379494-b00ceec306ea?auto=format&fit=crop&q=80&w=1200',
      place: 'Triveni Ghat | Rishikesh',
      likes: '2.1K',
      comments: '95',
    },
    {
      name: 'Aiden Pearce',
      location: "Cox’s Bazar, Bangladesh • 2d ago",
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
      caption: 'Endless stretches of golden sand meeting the roaring waves of the Bay of Bengal. Pure serenity! 🌊☀️',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1200',
      place: "Inani Beach | Cox’s Bazar",
      likes: '950',
      comments: '24',
    },
    {
      name: 'Priya Das',
      location: 'Sylhet, Bangladesh • 3d ago',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=1200',
      caption: 'Lush green carpet tea gardens as far as the eyes can see. The aroma of fresh rain on tea leaves is unmatched! 🍃🌧️',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1200',
      place: 'Sreemangal | Sylhet',
      likes: '1.5K',
      comments: '60',
    },
  ];

  const filteredPosts = posts.filter((post) => {
    if (!searchDestination) return true;
    return (
      post.location.toLowerCase().includes(searchDestination.toLowerCase()) ||
      post.place.toLowerCase().includes(searchDestination.toLowerCase()) ||
      post.caption.toLowerCase().includes(searchDestination.toLowerCase())
    );
  });

  return (
    <div className="relative min-h-screen bg-[#030712] text-slate-100 font-sans selection:bg-blue-600 selection:text-white pb-12 overflow-hidden">
      {/* CUSTOM STYLISH SCROLLBAR STYLES */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(3, 7, 18, 0.6);
          border-radius: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(14, 116, 144, 0.5);
          border-radius: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(14, 116, 144, 0.8);
        }
      `,
        }}
      />

      {/* SEAMLESS MATCHING AMBIENT BACKGROUND GRADIENTS */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-250 h-125 bg-linear-to-b from-cyan-950/20 via-blue-950/10 to-transparent rounded-full blur-3xl opacity-60" />
        <div className="absolute top-[40%] right-[-10%] w-150 h-150 bg-sky-950/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-20">
        {/* PREMIUM HEADER SECTION */}
        <header className="px-8 md:px-16 pt-10 pb-6 bg-transparent">
          <div className="w-full mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
            <div>
              <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white flex items-center gap-2.5 font-serif drop-shadow-md">
                Connect With{' '}
                <span className="bg-linear-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">
                  Travellers
                </span>
              </h1>
              <p className="text-sm text-cyan-200/70 mt-1 font-medium tracking-wide">
                Real people. Real journeys. Better travel, together.
              </p>
            </div>
          </div>
        </header>

        {/* MAIN CONTAINER */}
        <main className="w-full mx-auto px-4 sm:px-8 lg:px-12 mt-2 space-y-6">
          {/* CONTENT GRID - TOP SECTION (Swapped Order: Reference Card Left, Feed Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* LEFT COLUMN: MASTERPIECE EXACT REFERENCE CARD (5 Cols) */}
            <div className="lg:col-span-5 space-y-6">
              {/* MASTERPIECE EXACT REFERENCE CARD */}
              <div className="relative rounded-[28px] border border-cyan-500/30 overflow-hidden shadow-2xl bg-[#030712]">
                {/* Background image & gradient overlays covering the top half */}
                <div className="absolute top-0 inset-x-0 h-95 z-0 pointer-events-none">
                  <div className="absolute inset-0 bg-linear-to-t from-[#030712] via-[#030712]/70 to-transparent z-10" />
                  <div className="absolute inset-0 bg-linear-to-r from-[#030712]/90 via-transparent to-[#030712]/40 z-10" />
                  <Image
                    src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1600"
                    alt="Resort Sunset View"
                    fill
                    unoptimized
                    className="object-cover object-center filter brightness-75"
                  />
                </div>

                <div className="relative z-20 p-6 sm:p-8 space-y-6">
                  {/* Header Content */}
                  <div className="space-y-4 pt-2">
                    <div className="space-y-2">
                      <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white leading-[1.15] font-serif">
                        Your Journey,
                        <br />
                        <span className="bg-linear-to-r from-cyan-300 via-sky-400 to-blue-500 bg-clip-text text-transparent">
                          Perfectly Booked
                        </span>
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-300 max-w-sm leading-relaxed font-normal">
                        Hotels, Hostels, Resorts & Restaurants
                        <br />
                        — all in one trusted place.
                      </p>
                    </div>
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-3 pt-1">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shrink-0">
                        <ShieldCheck className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white">Handpicked Stays</h4>
                        <p className="text-[11px] text-slate-400">
                          Quality stays, personally curated for you
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shrink-0">
                        <Percent className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white">
                          Best Prices Guaranteed
                        </h4>
                        <p className="text-[11px] text-slate-400">
                          Exclusive deals you won&apos;t find elsewhere
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shrink-0">
                        <Lock className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white">Secure Booking</h4>
                        <p className="text-[11px] text-slate-400">
                          Safe payments & easy cancellations
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shrink-0">
                        <Headphones className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white">24/7 Support</h4>
                        <p className="text-[11px] text-slate-400">
                          We&apos;re here for you, anytime
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* 3 Interactive Category Cards Carousel Preview */}
                  <div className="grid grid-cols-3 gap-2 pt-2">
                    {/* Card 1 */}
                    <div className="relative rounded-2xl overflow-hidden border border-cyan-500/30 group h-48 flex flex-col justify-end p-2.5 bg-slate-900 shadow-xl">
                      <div className="absolute inset-0 z-0">
                        <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/40 to-transparent z-10" />
                        <Image
                          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=400"
                          alt="Hotel"
                          fill
                          unoptimized
                          className="object-cover group-hover:scale-105 transition duration-500"
                        />
                      </div>
                      <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-slate-950/80 backdrop-blur-md p-1.5 rounded-full border border-cyan-500/30 text-cyan-400 z-20">
                        <Hotel className="w-3.5 h-3.5" />
                      </div>
                      <div className="relative z-10 text-center">
                        <h5 className="text-[11px] font-bold text-white leading-tight mb-0.5">
                          Hotels & Resorts
                        </h5>
                        <p className="text-[9px] text-slate-300 leading-tight">
                          Luxury, comfort & unforgettable stays
                        </p>
                      </div>
                    </div>

                    {/* Card 2 */}
                    <div className="relative rounded-2xl overflow-hidden border border-cyan-500/30 group h-48 flex flex-col justify-end p-2.5 bg-slate-900 shadow-xl">
                      <div className="absolute inset-0 z-0">
                        <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/40 to-transparent z-10" />
                        <Image
                          src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=400"
                          alt="Hostels"
                          fill
                          unoptimized
                          className="object-cover group-hover:scale-105 transition duration-500"
                        />
                      </div>
                      <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-slate-950/80 backdrop-blur-md p-1.5 rounded-full border border-cyan-500/30 text-cyan-400 z-20">
                        <Bed className="w-3.5 h-3.5" />
                      </div>
                      <div className="relative z-10 text-center">
                        <h5 className="text-[11px] font-bold text-white leading-tight mb-0.5">
                          Hostels
                        </h5>
                        <p className="text-[9px] text-slate-300 leading-tight">
                          Affordable stays for every traveler
                        </p>
                      </div>
                    </div>

                    {/* Card 3 */}
                    <div className="relative rounded-2xl overflow-hidden border border-cyan-500/30 group h-48 flex flex-col justify-end p-2.5 bg-slate-900 shadow-xl">
                      <div className="absolute inset-0 z-0">
                        <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/40 to-transparent z-10" />
                        <Image
                          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=400"
                          alt="Restaurants"
                          fill
                          unoptimized
                          className="object-cover group-hover:scale-105 transition duration-500"
                        />
                      </div>
                      <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-slate-950/80 backdrop-blur-md p-1.5 rounded-full border border-cyan-500/30 text-cyan-400 z-20">
                        <Utensils className="w-3.5 h-3.5" />
                      </div>
                      <div className="relative z-10 text-center">
                        <h5 className="text-[11px] font-bold text-white leading-tight mb-0.5">
                          Restaurants
                        </h5>
                        <p className="text-[9px] text-slate-300 leading-tight">
                          Delicious food, local & global cuisines
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Category Navigation Bar With Default Cursor & No Selection */}
                  <div className="grid grid-cols-4 gap-2 pt-3 pb-3 border-y border-cyan-500/20 bg-[#030712]/40 backdrop-blur-md rounded-xl px-2">
                    <div className="flex flex-col items-center text-center p-2 rounded-lg cursor-default select-none">
                      <Hotel className="w-4 h-4 text-cyan-400 mb-1" />
                      <span className="text-[9px] font-extrabold text-white uppercase tracking-wider">
                        HOTELS
                      </span>
                    </div>
                    <div className="flex flex-col items-center text-center p-2 rounded-lg cursor-default select-none">
                      <Bed className="w-4 h-4 text-cyan-400 mb-1" />
                      <span className="text-[9px] font-extrabold text-white uppercase tracking-wider">
                        HOSTELS
                      </span>
                    </div>
                    <div className="flex flex-col items-center text-center p-2 rounded-lg cursor-default select-none">
                      <Palmtree className="w-4 h-4 text-cyan-400 mb-1" />
                      <span className="text-[9px] font-extrabold text-white uppercase tracking-wider">
                        RESORTS
                      </span>
                    </div>
                    <div className="flex flex-col items-center text-center p-2 rounded-lg cursor-default select-none">
                      <Utensils className="w-4 h-4 text-cyan-400 mb-1" />
                      <span className="text-[9px] font-extrabold text-white uppercase tracking-wider">
                        RESTAURANTS
                      </span>
                    </div>
                  </div>

                  {/* CTA Button & Social Proof */}
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-cyan-500/10">
                    <Link
                      href="/hotels"
                      className="w-full sm:w-auto px-6 py-3.5 bg-linear-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition flex items-center justify-center gap-2 shadow-xl shadow-cyan-500/20"
                    >
                      Explore Now <ArrowRight className="w-4 h-4" />
                    </Link>

                    <div className="flex items-center gap-3">
                      <div className="flex -space-x-2 overflow-hidden">
                        <div className="relative h-7 w-7 rounded-full ring-2 ring-[#030712] overflow-hidden shrink-0">
                          <Image
                            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100"
                            alt="User"
                            fill
                            unoptimized
                            className="object-cover"
                          />
                        </div>
                        <div className="relative h-7 w-7 rounded-full ring-2 ring-[#030712] overflow-hidden shrink-0">
                          <Image
                            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100"
                            alt="User"
                            fill
                            unoptimized
                            className="object-cover"
                          />
                        </div>
                        <div className="relative h-7 w-7 rounded-full ring-2 ring-[#030712] overflow-hidden shrink-0">
                          <Image
                            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100"
                            alt="User"
                            fill
                            unoptimized
                            className="object-cover"
                          />
                        </div>
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-400 font-medium">
                          Trusted by 50K+ Travelers
                        </p>
                        <div className="flex items-center gap-0.5 text-cyan-400 mt-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-current" />
                          ))}
                          <span className="text-[10px] font-bold text-white ml-1">4.8/5</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Famous Travellers & Trending Destinations Side-by-Side */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Famous Travellers */}
                <div className="bg-[#0b1326]/75 backdrop-blur-xl rounded-2xl border border-cyan-500/20 p-4 shadow-xl">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold bg-linear-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent text-sm">
                      Famous Travellers
                    </h3>
                    <a href="#all" className="text-[11px] text-cyan-400 hover:underline">
                      View All
                    </a>
                  </div>
                  <div className="space-y-3">
                    {[
                      {
                        name: 'WanderWithAarav',
                        followers: '1.2M Followers',
                        img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120',
                      },
                      {
                        name: 'TheTravelDuo',
                        followers: '987K Followers',
                        img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120',
                      },
                      {
                        name: 'Nomadic Rahul',
                        followers: '856K Followers',
                        img: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=120',
                      },
                    ].map((user, idx) => (
                      <div key={idx} className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="relative w-9 h-9 rounded-full overflow-hidden border border-cyan-400/30 shrink-0">
                            <Image
                              src={user.img}
                              alt={user.name}
                              fill
                              unoptimized
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <div className="flex items-center gap-1">
                              <span className="text-xs font-bold text-white">{user.name}</span>
                              <svg
                                className="w-3 h-3 text-cyan-400 fill-current"
                                viewBox="0 0 24 24"
                              >
                                <path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z" />
                              </svg>
                            </div>
                            <p className="text-[10px] text-slate-400">{user.followers}</p>
                          </div>
                        </div>
                        <button className="px-3 py-1 bg-cyan-500/10 hover:bg-linear-to-r hover:from-cyan-500 hover:to-blue-600 text-cyan-400 hover:text-white rounded-md text-xs font-medium transition border border-cyan-500/30">
                          Follow
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Trending Destinations */}
                <div className="bg-[#0b1326]/75 backdrop-blur-xl rounded-2xl border border-cyan-500/20 p-4 shadow-xl">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold bg-linear-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent text-sm">
                      Trending Destinations
                    </h3>
                    <a href="#all" className="text-[11px] text-cyan-400 hover:underline">
                      View All
                    </a>
                  </div>
                  <div className="space-y-2.5">
                    {[
                      {
                        name: 'Manali',
                        posts: '12.5K Posts',
                        img: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&q=80&w=120',
                      },
                      {
                        name: 'Spiti Valley',
                        posts: '8.7K Posts',
                        img: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&q=80&w=120',
                      },
                      {
                        name: 'Rishikesh',
                        posts: '7.2K Posts',
                        img: 'https://images.unsplash.com/photo-1594970379494-b00ceec306ea?auto=format&fit=crop&q=80&w=120',
                      },
                      {
                        name: 'Goa',
                        posts: '6.1K Posts',
                        img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&q=80&w=120',
                      },
                    ].map((dest, idx) => (
                      <div
                        key={idx}
                        onClick={() => setSearchDestination(dest.name)}
                        className="flex items-center justify-between group cursor-pointer hover:bg-cyan-500/10 p-1.5 rounded-lg transition"
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="relative w-9 h-9 rounded-lg overflow-hidden border border-cyan-400/20 shrink-0">
                            <Image
                              src={dest.img}
                              alt={dest.name}
                              fill
                              unoptimized
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-white group-hover:text-cyan-300 transition">
                              {dest.name}
                            </h4>
                            <p className="text-[10px] text-slate-400">{dest.posts}</p>
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-300 transition" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: NAVIGATION BAR & SCROLLABLE POSTS CONTAINER (7 Cols) */}
            <div className="lg:col-span-7 bg-[#0b1326]/75 backdrop-blur-xl rounded-2xl border border-cyan-500/20 p-5 flex flex-col space-y-5 shadow-2xl shadow-cyan-950/30">
              {/* NAVIGATION SUB-BAR & CREATE POST */}
              <div className="flex flex-wrap items-center justify-between bg-[#030712]/60 p-2.5 rounded-xl border border-cyan-500/20 gap-2 shrink-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    onClick={() => setActiveTab('For You')}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 font-medium rounded-lg text-xs transition ${
                      activeTab === 'For You'
                        ? 'bg-linear-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20'
                        : 'text-slate-400 hover:text-cyan-300 hover:bg-slate-800/50'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" /> For You
                  </button>
                  <button
                    onClick={() => setActiveTab('Following')}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 font-medium rounded-lg text-xs transition ${
                      activeTab === 'Following'
                        ? 'bg-linear-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20'
                        : 'text-slate-400 hover:text-cyan-300 hover:bg-slate-800/50'
                    }`}
                  >
                    <Users className="w-3.5 h-3.5" /> Following
                  </button>
                  <button
                    onClick={() => setActiveTab('Trending')}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 font-medium rounded-lg text-xs transition ${
                      activeTab === 'Trending'
                        ? 'bg-linear-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20'
                        : 'text-slate-400 hover:text-cyan-300 hover:bg-slate-800/50'
                    }`}
                  >
                    <Flame className="w-3.5 h-3.5 text-cyan-400" /> Trending
                  </button>
                  <button
                    onClick={() => setActiveTab('Nearby')}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 font-medium rounded-lg text-xs transition ${
                      activeTab === 'Nearby'
                        ? 'bg-linear-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20'
                        : 'text-slate-400 hover:text-cyan-300 hover:bg-slate-800/50'
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5 text-cyan-400" /> Nearby
                  </button>

                  {/* COMPACT SEARCH BY DESTINATION BOX */}
                  <div className="relative flex items-center bg-[#030712]/90 rounded-lg border border-cyan-500/30 px-2 py-1">
                    <Search className="w-3 h-3 text-cyan-400 mr-1.5 shrink-0" />
                    <input
                      type="text"
                      value={searchDestination}
                      onChange={(e) => setSearchDestination(e.target.value)}
                      placeholder="Search..."
                      className="w-20 sm:w-24 bg-transparent text-[11px] text-slate-100 placeholder-slate-400 focus:outline-none"
                    />
                    {searchDestination && (
                      <button
                        onClick={() => setSearchDestination('')}
                        className="text-[10px] text-cyan-400 hover:text-cyan-300 ml-1 px-1 rounded bg-cyan-500/10"
                      >
                        ×
                      </button>
                    )}
                  </div>
                </div>

                <button className="flex items-center justify-center gap-1.5 px-3 py-1.5 bg-linear-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-medium rounded-lg text-xs transition shadow-md shadow-cyan-500/20 whitespace-nowrap">
                  <Plus className="w-3.5 h-3.5" /> Create Post
                </button>
              </div>

              {/* SCROLLABLE POSTS CONTAINER */}
              <div className="h-252 overflow-y-auto pr-3 space-y-6 custom-scrollbar">
                {filteredPosts.length > 0 ? (
                  filteredPosts.map((post, idx) => (
                    <div
                      key={idx}
                      className="bg-[#030712]/60 rounded-xl p-4 border border-cyan-500/20 flex flex-col justify-between"
                    >
                      <div>
                        {/* User Info Header */}
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-cyan-400/40 shrink-0">
                              <Image
                                src={post.avatar}
                                alt={post.name}
                                fill
                                unoptimized
                                className="object-cover"
                              />
                            </div>
                            <div>
                              <div className="flex items-center gap-1.5">
                                <h3 className="font-semibold text-white text-sm">
                                  {post.name}
                                </h3>
                                <svg
                                  className="w-4 h-4 text-cyan-400 fill-current"
                                  viewBox="0 0 24 24"
                                >
                                  <path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z" />
                                </svg>
                              </div>
                              <p className="text-xs text-slate-400">{post.location}</p>
                            </div>
                          </div>
                          <button className="text-slate-400 hover:text-white p-1">
                            <span className="text-lg tracking-widest font-bold">•••</span>
                          </button>
                        </div>

                        {/* Caption */}
                        <p className="text-sm text-slate-200 mb-3 leading-relaxed whitespace-pre-line">
                          {post.caption}
                        </p>

                        {/* Post Image Container */}
                        <div className="relative rounded-xl overflow-hidden mb-3 group shadow-lg h-72 sm:h-80 w-full">
                          <Image
                            src={post.image}
                            alt="Post attachment"
                            fill
                            unoptimized
                            className="object-cover group-hover:scale-105 transition duration-500"
                          />
                          <div className="absolute top-3 right-3 z-10 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-cyan-400/30 text-xs font-medium text-white">
                            <MapPin className="w-3.5 h-3.5 text-cyan-400 fill-current" />
                            <span>{post.place}</span>
                          </div>
                        </div>
                      </div>

                      {/* Post Action Buttons */}
                      <div className="flex items-center justify-between pt-3 border-t border-cyan-500/10 text-slate-400 text-sm">
                        <div className="flex items-center gap-6">
                          <button className="flex items-center gap-2 text-red-500 hover:text-red-400 transition">
                            <Heart className="w-5 h-5 fill-current text-red-500" />
                            <span className="font-semibold text-white">{post.likes}</span>
                          </button>
                          <button className="flex items-center gap-2 hover:text-cyan-300 transition">
                            <MessageCircle className="w-5 h-5" />
                            <span>{post.comments}</span>
                          </button>
                        </div>
                        <div className="flex items-center gap-4">
                          <button className="flex items-center gap-1.5 hover:text-cyan-300 transition">
                            <Share2 className="w-4 h-4" />
                            <span className="text-xs">Share</span>
                          </button>
                          <button className="hover:text-cyan-300 transition">
                            <Bookmark className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-16 text-slate-400 text-sm">
                    No traveller posts found matching &quot;{searchDestination}&quot;. Try searching for another destination!
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* SHARED ITINERARIES SECTION */}
          <div className="bg-linear-to-br from-[#0b1326]/90 via-[#060e22]/95 to-[#0b1326]/90 backdrop-blur-2xl rounded-4xl border border-cyan-500/30 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
            {/* Ambient luxury glows */}
            <div className="absolute top-0 right-1/4 w-125 h-62.5 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-10 w-100 h-50 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

            {/* Section Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4 relative z-10 border-b border-cyan-500/15 pb-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-[11px] font-bold text-cyan-400 uppercase tracking-widest mb-2.5 shadow-sm">
                  <Sparkles className="w-3.5 h-3.5" /> Curated Routes
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-white font-serif tracking-tight">
                  Shared Itineraries
                </h3>
                <p className="text-xs sm:text-sm text-slate-300/80 mt-1 max-w-xl font-normal">
                  Handcrafted travel blueprints & master guides shared by verified globetrotters for your next unforgettable escape.
                </p>
              </div>
              <Link
                href="/travellers/t-Itineraries"
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-linear-to-r from-cyan-500/20 to-blue-600/20 hover:from-cyan-500 hover:to-blue-600 text-cyan-300 hover:text-white text-xs font-bold transition-all duration-300 border border-cyan-500/40 shadow-xl shadow-cyan-950/50 whitespace-nowrap self-start sm:self-auto"
              >
                <span>View All Itineraries</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Itinerary Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
              {[
                {
                  title: '7 Days in Himachal',
                  user: 'TravelWithNeha',
                  days: '7 Days / 6 Nights',
                  place: 'Himachal',
                  price: '₹24,999',
                  rating: '4.9',
                  likes: '1.4K',
                  saves: '820',
                  img: 'https://images.unsplash.com/photo-1597812988182-a77322394016?auto=format&fit=crop&q=80&w=600',
                  avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100',
                },
                {
                  title: 'Spiti Valley Road Trip',
                  user: 'WanderWithAarav',
                  days: '6 Days / 5 Nights',
                  place: 'Himachal',
                  price: '₹32,500',
                  rating: '4.8',
                  likes: '2.1K',
                  saves: '1.5K',
                  img: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&q=80&w=600',
                  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100',
                },
                {
                  title: 'Rishikesh Yoga Retreat',
                  user: 'SoulfulYatra',
                  days: '4 Days / 3 Nights',
                  place: 'Uttarakhand',
                  price: '₹15,200',
                  rating: '4.9',
                  likes: '980',
                  saves: '640',
                  img: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&q=80&w=600',
                  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100',
                },
                {
                  title: 'Goa Beach Escape',
                  user: 'Travel_Duo',
                  days: '5 Days / 4 Nights',
                  place: 'Goa',
                  price: '₹18,999',
                  rating: '4.7',
                  likes: '1.8K',
                  saves: '1.1K',
                  img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&q=80&w=600',
                  avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=100',
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="group relative bg-[#040917] rounded-2xl overflow-hidden border border-cyan-500/25 hover:border-cyan-400/70 transition-all duration-500 shadow-2xl flex flex-col hover:-translate-y-1.5"
                >
                  {/* Card Banner Image with Glass Overlays */}
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={item.img}
                      alt={item.title}
                      fill
                      unoptimized
                      className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-[#040917] via-[#040917]/30 to-black/20" />

                    {/* Floating Rating Badge */}
                    <div className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-xl bg-black/70 backdrop-blur-md border border-cyan-500/40 flex items-center gap-1 text-xs font-extrabold text-white shadow-lg">
                      <Star className="w-3.5 h-3.5 text-cyan-400 fill-current" />
                      <span>{item.rating}</span>
                    </div>

                    {/* Floating Price Badge */}
                    <div className="absolute top-3 right-3 z-10 px-3 py-1 rounded-xl bg-linear-to-r from-cyan-500 to-blue-600 backdrop-blur-md border border-cyan-300/40 text-xs font-black text-white tracking-wide shadow-xl">
                      {item.price}
                    </div>
                  </div>

                  {/* Card Content Body */}
                  <div className="p-4 sm:p-5 flex flex-col grow justify-between space-y-4">
                    {/* Creator Profile Float Badge */}
                    <div className="flex items-center gap-2.5 -mt-9 relative z-10 bg-[#060e22]/95 backdrop-blur-xl px-3 py-1.5 rounded-xl border border-cyan-500/30 w-fit shadow-xl">
                      <div className="relative w-6 h-6 rounded-full overflow-hidden border border-cyan-400/60 shadow-sm shrink-0">
                        <Image
                          src={item.avatar}
                          alt={item.user}
                          fill
                          unoptimized
                          className="object-cover"
                        />
                      </div>
                      <span className="text-[11px] font-semibold text-slate-100 tracking-tight">
                        {item.user}
                      </span>
                    </div>

                    {/* Title */}
                    <div>
                      <h4 className="font-bold text-white text-base leading-snug group-hover:text-cyan-300 transition-colors font-serif">
                        {item.title}
                      </h4>
                    </div>

                    {/* Meta Details Panel */}
                    <div className="pt-3 space-y-2.5 bg-[#060e22]/50 p-3 rounded-xl border border-cyan-500/10">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1.5 text-cyan-300 font-semibold">
                          <Clock className="w-3.5 h-3.5 text-cyan-400" />
                          <span>{item.days}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-slate-300 font-medium">
                          <MapPin className="w-3.5 h-3.5 text-sky-400" />
                          <span>{item.place}</span>
                        </div>
                      </div>

                      {/* Likes & Saves Counters Bar */}
                      <div className="flex items-center justify-between text-[11px] text-slate-300 px-1 pt-1 font-medium">
                        <div className="flex items-center gap-1 text-rose-400">
                          <Heart className="w-3.5 h-3.5 fill-current" />
                          <span>{item.likes} Likes</span>
                        </div>
                        <div className="flex items-center gap-1 text-cyan-400">
                          <Bookmark className="w-3.5 h-3.5 fill-current" />
                          <span>{item.saves} Saves</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-cyan-500/10">
                        <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20 uppercase tracking-widest">
                          Verified Itinerary
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            className="p-2 rounded-lg bg-cyan-500/10 hover:bg-linear-to-r hover:from-rose-500 hover:to-pink-600 text-rose-400 hover:text-white transition-all duration-300 border border-cyan-500/30 shadow-md"
                            title="Add to Wishlist"
                          >
                            <Heart className="w-3.5 h-3.5 hover:fill-current" />
                          </button>
                          <button
                            className="p-2 rounded-lg bg-cyan-500/10 hover:bg-linear-to-r hover:from-cyan-500 hover:to-blue-600 text-cyan-300 hover:text-white transition-all duration-300 border border-cyan-500/30 shadow-md"
                            title="Bookmark"
                          >
                            <Bookmark className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* COMMUNITIES TO JOIN SECTION */}
          <div className="bg-linear-to-br from-[#0b1326]/90 via-[#060e22]/95 to-[#0b1326]/90 backdrop-blur-2xl rounded-4xl border border-cyan-500/30 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
            {/* Ambient luxury glows */}
            <div className="absolute top-0 left-1/4 w-125 h-62.5 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="flex items-center justify-between mb-8 relative z-10 border-b border-cyan-500/15 pb-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-[11px] font-bold text-cyan-400 uppercase tracking-widest mb-2.5 shadow-sm">
                  <Users className="w-3.5 h-3.5" /> Tribe & Groups
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-white font-serif tracking-tight">
                  Communities to Join
                </h3>
                <p className="text-xs sm:text-sm text-slate-300/80 mt-1 max-w-xl font-normal">
                  Find your tribe, connect with expert community leads, and travel together.
                </p>
              </div>
              <Link
                href="/travellers/t-Communities"
                className="group text-xs text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1.5 transition"
              >
                <span>View All Communities</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative z-10">
              {[
                {
                  name: 'Backpackers India',
                  members: '18.7K Members',
                  creator: '@roamwithaashish',
                  rating: '4.9',
                  img: 'https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?auto=format&fit=crop&q=80&w=200',
                  bgImg: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&q=80&w=600',
                },
                {
                  name: 'Himalayan Explorers',
                  members: '12.1K Members',
                  creator: '@himalayan_tanmay',
                  rating: '4.8',
                  img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=200',
                  bgImg: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=600',
                },
                {
                  name: 'Solo Travellers Club',
                  members: '9.8K Members',
                  creator: '@solorohit',
                  rating: '4.9',
                  img: 'https://images.unsplash.com/photo-1503220317375-aaad61436b1b?auto=format&fit=crop&q=80&w=200',
                  bgImg: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=600',
                },
                {
                  name: 'Road Trip Enthusiasts',
                  members: '15.3K Members',
                  creator: '@gearhead_simran',
                  rating: '4.7',
                  img: 'https://images.unsplash.com/photo-1506015391300-4802dc74de2e?auto=format&fit=crop&q=80&w=200',
                  bgImg: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=600',
                },
              ].map((comm, idx) => (
                <div
                  key={idx}
                  className="relative rounded-2xl p-5 border border-cyan-500/25 hover:border-cyan-400/75 transition-all duration-300 flex flex-col items-center text-center overflow-hidden group shadow-xl"
                >
                  {/* Background Image Container with High Visibility Opacity */}
                  <div className="absolute inset-0 z-0 pointer-events-none rounded-2xl overflow-hidden">
                    <Image
                      src={comm.bgImg}
                      alt={comm.name}
                      fill
                      unoptimized
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-90 rounded-2xl"
                    />
                    <div className="absolute inset-0 bg-[#040917]/25 backdrop-blur-[0.5px]" />
                    <div className="absolute inset-0 bg-linear-to-t from-[#040917] via-[#040917]/20 to-transparent" />
                  </div>

                  {/* Rating badge */}
                  <div className="absolute top-3 right-3 z-10 px-2 py-0.5 rounded-lg bg-black/60 backdrop-blur-md border border-cyan-500/35 flex items-center gap-1 text-[11px] font-bold text-white">
                    <Star className="w-3 h-3 text-cyan-400 fill-current" />
                    <span>{comm.rating}</span>
                  </div>

                  {/* Clean Modern Avatar Container */}
                  <div className="relative z-10 mb-3 group-hover:scale-105 transition-transform duration-300">
                    <div className="absolute inset-0 rounded-full bg-cyan-500/20 blur-md transform scale-110" />
                    <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-cyan-400/40 shadow-xl">
                      <Image
                        src={comm.img}
                        alt={comm.name}
                        fill
                        unoptimized
                        className="object-cover"
                      />
                    </div>
                  </div>

                  {/* Community Name & Creator ID */}
                  <h4 className="relative z-10 font-bold text-white text-sm mb-0.5 group-hover:text-cyan-300 transition-colors font-serif">
                    {comm.name}
                  </h4>
                  <p className="relative z-10 text-[11px] text-cyan-400 font-medium mb-1">
                    {comm.creator}
                  </p>
                  <p className="relative z-10 text-[11px] text-slate-400 mb-4">
                    {comm.members}
                  </p>

                  {/* Join Button */}
                  <button className="relative z-10 w-full py-2 bg-cyan-500/10 hover:bg-linear-to-r hover:from-cyan-500 hover:to-blue-600 text-cyan-300 hover:text-white rounded-xl text-xs font-bold transition-all duration-300 border border-cyan-500/30 shadow-md">
                    Join Community
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* BOTTOM STATS & CTA BAR */}
          <div className="bg-linear-to-r from-[#0b1326]/90 via-[#101b38]/90 to-[#0b1326]/90 backdrop-blur-xl rounded-2xl border border-cyan-500/30 p-5 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 w-full lg:w-auto divide-y sm:divide-y-0 sm:divide-x divide-cyan-500/20">
              <div className="flex items-center gap-3 pt-4 sm:pt-0 sm:px-4 first:pl-0">
                <div className="p-2.5 bg-cyan-500/10 text-cyan-400 rounded-xl border border-cyan-500/20">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-lg font-extrabold text-white">50K+</h4>
                  <p className="text-[11px] text-slate-400">Active Travellers</p>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-4 sm:pt-0 sm:px-4">
                <div className="p-2.5 bg-cyan-500/10 text-cyan-400 rounded-xl border border-cyan-500/20">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-lg font-extrabold text-white">120K+</h4>
                  <p className="text-[11px] text-slate-400">Trips Planned</p>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-4 sm:pt-0 sm:px-4">
                <div className="p-2.5 bg-cyan-500/10 text-cyan-400 rounded-xl border border-cyan-500/20">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-lg font-extrabold text-white">25K+</h4>
                  <p className="text-[11px] text-slate-400">Itineraries Shared</p>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-4 sm:pt-0 sm:px-4">
                <div className="p-2.5 bg-cyan-500/10 text-cyan-400 rounded-xl border border-cyan-500/20">
                  <Star className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <h4 className="text-lg font-extrabold text-white">4.8/5</h4>
                  <p className="text-[11px] text-slate-400">User Rating</p>
                </div>
              </div>
            </div>

            {/* Right Action Callout */}
            <div className="flex flex-col sm:flex-row items-center justify-between w-full lg:w-auto gap-4 bg-slate-900/60 p-4 rounded-xl border border-cyan-500/20">
              <div>
                <h4 className="font-bold bg-linear-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent text-xs sm:text-sm">
                  Be a part of TravelPeacely
                </h4>
                <p className="text-[11px] text-slate-400">
                  More travellers. More stories. A better travel community.
                </p>
              </div>
              <Link
                href="/travellers"
                className="px-5 py-2.5 bg-linear-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white rounded-xl text-xs font-bold transition flex items-center gap-2 shadow-xl shadow-cyan-500/20 whitespace-nowrap"
              >
                Explore Now <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}