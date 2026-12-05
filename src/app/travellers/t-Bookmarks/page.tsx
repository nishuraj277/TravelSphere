'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Bookmark,
  Search,
  Trash2,
  ExternalLink,
  MapPin,
  Heart,
  MessageSquare,
} from 'lucide-react';

// Initial saved bookmarks data with updated categories (Hotels & Destination)
const initialBookmarks = [
  {
    id: 1,
    title: "Hidden gems of Spiti Valley - Complete Guide",
    category: "Itineraries",
    author: "Rohit Verma",
    location: "Spiti Valley, Himachal",
    date: "Saved 2 days ago",
    img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
    likes: "1.4K",
    comments: "52",
  },
  {
    id: 2,
    title: "Luxury Mountain Resort & Spa view in Manali",
    category: "Hotels",
    author: "Mehak Sharma",
    location: "Manali, Himachal",
    date: "Saved 3 days ago",
    img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
    likes: "950",
    comments: "41",
  },
  {
    id: 3,
    title: "The ultimate blue waters of Pangong Lake, Ladakh",
    category: "Destination",
    author: "Ananya Sharma",
    location: "Ladakh, India",
    date: "Saved 5 days ago",
    img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    likes: "3.2K",
    comments: "148",
  },
  {
    id: 4,
    title: "Boutique Heritage Stay inside Old Goa",
    category: "Hotels",
    author: "Priya Malhotra",
    location: "Goa, India",
    date: "Saved 1 week ago",
    img: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80",
    likes: "1.1K",
    comments: "29",
  },
];

export default function TBookmarks() {
  const [bookmarks, setBookmarks] = useState(initialBookmarks);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Handle delete bookmark
  const handleDelete = (id: number) => {
    setBookmarks(bookmarks.filter((item) => item.id !== id));
  };

  // Filter bookmarks based on category and search query
  const filteredBookmarks = bookmarks.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="lg:col-span-9 space-y-6">
      {/* Header & Controls Bar */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
        {/* Categories Filter Tabs (All, Itineraries, Hotels, Destination) */}
        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          {['All', 'Itineraries', 'Hotels', 'Destination'].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition ${
                activeCategory === cat
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="w-full sm:w-72 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 flex items-center gap-2">
          <Search size={16} className="text-slate-400" />
          <input
            type="text"
            placeholder="Search bookmarks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent text-xs text-slate-700 focus:outline-none w-full"
          />
        </div>
      </div>

      {/* Bookmarked Items Grid */}
      {filteredBookmarks.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredBookmarks.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 flex flex-col justify-between transition hover:shadow-md"
            >
              <div>
                {/* Image & Category Badge */}
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-black/50 backdrop-blur-md text-white text-[10px] font-semibold px-2.5 py-1 rounded-full">
                    {item.category}
                  </span>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="absolute top-3 right-3 bg-white/80 hover:bg-rose-500 hover:text-white text-slate-700 p-2 rounded-full transition shadow-sm"
                    title="Remove Bookmark"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>

                {/* Content Details */}
                <div className="p-4 space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span>By {item.author}</span>
                    <span>{item.date}</span>
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm line-clamp-2 hover:text-blue-600 cursor-pointer transition">
                    {item.title}
                  </h4>
                  <p className="text-slate-500 text-xs flex items-center gap-1">
                    <MapPin size={12} className="text-rose-500" /> {item.location}
                  </p>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="px-4 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1 text-rose-500">
                    <Heart size={14} fill="currentColor" /> {item.likes}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageSquare size={14} /> {item.comments}
                  </span>
                </div>
                <button className="text-blue-600 font-semibold flex items-center gap-1 hover:underline">
                  View Post <ExternalLink size={12} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-white rounded-2xl p-16 text-center shadow-sm border border-slate-100 flex flex-col items-center justify-center space-y-3">
          <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center">
            <Bookmark size={28} />
          </div>
          <h3 className="text-lg font-bold text-slate-900">No bookmarks found</h3>
          <p className="text-slate-500 text-xs max-w-sm">
            You haven&apos;t saved any bookmarks in this category yet, or your search didn&apos;t match anything.
          </p>
        </div>
      )}
    </div>
  );
}