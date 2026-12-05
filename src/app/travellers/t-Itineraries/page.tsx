'use client';

import React from 'react';
import Image from 'next/image';
import {
  Search,
  MapPin,
  TrendingUp,
  SlidersHorizontal,
  Flame,
  BadgeCheck,
  Compass,
  Users,
  Heart,
  Car,
  Leaf,
  ChevronRight,
  Bookmark,
  Star,
  MoreVertical,
  Plus,
  FileText,
  Share2,
  ChevronDown,
} from 'lucide-react';

export default function ItinerariesPage() {
  const categories = [
    { name: 'All', active: true, icon: null },
    { name: 'Trending', active: false, icon: <Flame className="w-4 h-4 text-orange-500" /> },
    { name: 'Verified', active: false, icon: <BadgeCheck className="w-4 h-4 text-blue-500" /> },
    { name: 'Adventure', active: false, icon: <Compass className="w-4 h-4 text-emerald-600" /> },
    { name: 'Family', active: false, icon: <Users className="w-4 h-4 text-indigo-500" /> },
    { name: 'Honeymoon', active: false, icon: <Heart className="w-4 h-4 text-rose-500" /> },
    { name: 'Road Trip', active: false, icon: <Car className="w-4 h-4 text-emerald-500" /> },
    { name: 'Relaxation', active: false, icon: <Leaf className="w-4 h-4 text-green-600" /> },
  ];

  const itineraries = [
    {
      id: 1,
      badge: 'Trending',
      badgeType: 'trending',
      image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80',
      duration: '7 Days',
      title: 'Himachal Adventure Trip',
      description: 'Explore the best of Himachal with adventure, nature and local experiences.',
      location: 'Himachal Pradesh',
      price: '₹12,999',
      creator: {
        name: 'Aman Sharma',
        role: 'Traveller & Creator',
        verified: true,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
      },
      rating: 4.8,
      reviews: 128,
    },
    {
      id: 2,
      badge: 'Verified',
      badgeType: 'verified',
      image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80',
      duration: '5 Days',
      title: 'Maldives Bliss Escape',
      description: 'Relax in paradise with crystal clear waters and luxury stays.',
      location: 'Maldives',
      price: '₹49,999',
      creator: {
        name: 'Priya Mehta',
        role: 'Travel Blogger',
        verified: true,
        avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=100&q=80',
      },
      rating: 4.9,
      reviews: 96,
    },
    {
      id: 3,
      badge: 'Trending',
      badgeType: 'trending',
      image: 'https://images.unsplash.com/photo-1599661046827-dacff0c0ffa3?auto=format&fit=crop&w=800&q=80',
      duration: '4 Days',
      title: 'Rajasthan Heritage Tour',
      description: 'Journey through royal palaces, forts and colorful bazaars.',
      location: 'Rajasthan',
      price: '₹8,499',
      creator: {
        name: 'Rahul Verma',
        role: 'Explorer',
        verified: true,
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80',
      },
      rating: 4.7,
      reviews: 74,
    },
    {
      id: 4,
      badge: 'New',
      badgeType: 'new',
      image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80',
      duration: '6 Days',
      title: 'Kerala Backwaters & Hills',
      description: 'Experience the backwaters, hill stations and vibrant culture.',
      location: 'Kerala',
      price: '₹15,999',
      creator: {
        name: 'Neha Iyer',
        role: 'Travel Creator',
        verified: true,
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80',
      },
      rating: 4.8,
      reviews: 53,
    },
  ];

  return (
    <div className="min-h-screen bg-transparent text-slate-900 font-sans p-0 sm:p-0">
      <div className="max-w-7xl mx-auto space-y-6 bg-white rounded-2xl p-5 sm:p-8 shadow-sm border border-slate-100">
        {/* Top Header Section */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                Itineraries
              </h1>
              <Compass className="w-5 h-5 text-indigo-600 transform rotate-45" />
            </div>
            <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
              Discover, create and share perfect travel plans with the world.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button className="flex items-center gap-2 bg-white border border-slate-200 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 transition shadow-sm">
              <FileText className="w-4 h-4 text-slate-500" />
              My Itineraries
            </button>
            <button className="flex items-center gap-2 bg-[#0B132B] text-white px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold hover:bg-[#1D2D50] transition shadow-sm">
              <Plus className="w-4 h-4" />
              Create Itinerary
            </button>
          </div>
        </header>

        {/* Filter Controls Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {/* Search Input */}
          <div className="relative lg:col-span-1">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Search destinations, themes or creators..."
              className="w-full bg-[#F8FAFC] border border-slate-200 text-slate-800 text-xs sm:text-sm rounded-xl pl-10 pr-3.5 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 placeholder-slate-400"
            />
          </div>

          {/* Destination Dropdown */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-500">
              <MapPin className="w-4 h-4" />
            </div>
            <select className="w-full bg-[#F8FAFC] border border-slate-200 text-slate-800 text-xs sm:text-sm rounded-xl pl-10 pr-8 py-2 appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 cursor-pointer">
              <option>All Destinations</option>
            </select>
            <span className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400">
              <ChevronDown className="w-4 h-4" />
            </span>
          </div>

          {/* Sort By & Filters Button Row */}
          <div className="flex gap-2 lg:col-span-2">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-500">
                <TrendingUp className="w-4 h-4" />
              </div>
              <select
                defaultValue="Popular"
                className="w-full bg-[#F8FAFC] border border-slate-200 text-slate-800 text-xs sm:text-sm rounded-xl pl-10 pr-8 py-2 appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 cursor-pointer"
              >
                <option value="Popular">Sort by: Popular</option>
                <option value="Latest">Sort by: Latest</option>
                <option value="PriceLow">Price: Low to High</option>
                <option value="PriceHigh">Price: High to Low</option>
              </select>
              <span className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400">
                <ChevronDown className="w-4 h-4" />
              </span>
            </div>
            <button className="flex items-center gap-1.5 bg-[#F8FAFC] border border-slate-200 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-100 transition">
              <SlidersHorizontal className="w-4 h-4 text-slate-500" />
              <span>Filters</span>
            </button>
          </div>
        </div>

        {/* Category Pills Bar */}
        <div className="flex items-center justify-between overflow-x-auto pb-1 gap-2.5 no-scrollbar">
          <div className="flex items-center gap-2">
            {categories.map((cat, index) => (
              <button
                key={index}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition shadow-sm ${
                  cat.active
                    ? 'bg-[#0B132B] text-white'
                    : 'bg-[#F8FAFC] border border-slate-200/90 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {cat.icon}
                {cat.name}
              </button>
            ))}
          </div>
          <button className="hidden lg:flex items-center text-xs sm:text-sm font-semibold text-slate-500 hover:text-slate-800 transition whitespace-nowrap pl-3">
            View All <ChevronRight className="w-4 h-4 ml-0.5" />
          </button>
        </div>

        {/* Itinerary Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {itineraries.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="relative h-44 w-full overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    unoptimized
                    className="object-cover hover:scale-105 transition duration-500"
                  />

                  <div className="absolute top-2.5 left-2.5 z-10">
                    {item.badgeType === 'trending' && (
                      <span className="flex items-center gap-1 bg-white/95 backdrop-blur-md text-orange-600 text-[11px] font-bold px-2 py-0.5 rounded-full shadow-sm">
                        <Flame className="w-3 h-3 fill-orange-500 text-orange-500" /> Trending
                      </span>
                    )}
                    {item.badgeType === 'verified' && (
                      <span className="flex items-center gap-1 bg-white/95 backdrop-blur-md text-blue-600 text-[11px] font-bold px-2 py-0.5 rounded-full shadow-sm">
                        <BadgeCheck className="w-3 h-3 text-blue-500" /> Verified
                      </span>
                    )}
                    {item.badgeType === 'new' && (
                      <span className="bg-white/95 backdrop-blur-md text-slate-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-sm">
                        New
                      </span>
                    )}
                  </div>

                  <button className="absolute top-2.5 right-2.5 z-10 w-7 h-7 rounded-full bg-black/30 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/50 transition">
                    <Bookmark className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="p-3.5 space-y-1.5">
                  <span className="text-blue-600 text-[11px] font-bold tracking-wide">
                    {item.duration}
                  </span>
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-slate-500 text-xs line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="p-3.5 pt-0 space-y-2.5">
                <div className="flex items-center justify-between text-xs text-slate-500 border-t border-slate-100 pt-2.5">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    <span>{item.location}</span>
                  </div>
                  <div className="font-bold text-slate-900 text-xs sm:text-sm">
                    {item.price}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-0.5">
                  <div className="flex items-center gap-2">
                    <div className="relative w-7 h-7 rounded-full overflow-hidden shrink-0">
                      <Image
                        src={item.creator.avatar}
                        alt={item.creator.name}
                        fill
                        unoptimized
                        className="object-cover"
                      />
                    </div>
                    <div className="leading-tight">
                      <div className="flex items-center gap-1">
                        <span className="text-xs font-bold text-slate-900">
                          {item.creator.name}
                        </span>
                        {item.creator.verified && (
                          <BadgeCheck className="w-3 h-3 text-blue-500 fill-blue-500/10" />
                        )}
                      </div>
                      <span className="text-[10px] text-slate-400">{item.creator.role}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <div className="flex items-center text-amber-400 text-xs font-bold">
                      <Star className="w-3 h-3 fill-amber-400 mr-0.5" />
                      <span>{item.rating}</span>
                      <span className="text-slate-400 text-[10px] ml-0.5">
                        ({item.reviews})
                      </span>
                    </div>
                    <button className="text-slate-400 hover:text-slate-600 p-0.5">
                      <MoreVertical className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Feature Breakdown Cards Banner */}
        <div className="bg-[#F8FAFC] border border-slate-200/80 rounded-2xl p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 shadow-sm">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0 text-blue-600">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-xs sm:text-sm">Discover</h4>
              <p className="text-slate-500 text-[11px] sm:text-xs mt-0.5 leading-relaxed">
                Find amazing itineraries created by travel experts and explorers.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0 text-emerald-600">
              <Plus className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-xs sm:text-sm">Create</h4>
              <p className="text-slate-500 text-[11px] sm:text-xs mt-0.5 leading-relaxed">
                Build your own itinerary with our easy to use planning tools.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center shrink-0 text-amber-500">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-xs sm:text-sm">Share</h4>
              <p className="text-slate-500 text-[11px] sm:text-xs mt-0.5 leading-relaxed">
                Share your itinerary and inspire other travellers.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center shrink-0 text-purple-600">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-xs sm:text-sm">Connect</h4>
              <p className="text-slate-500 text-[11px] sm:text-xs mt-0.5 leading-relaxed">
                Follow creators and connect with like-minded travel enthusiasts.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}