'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Search,
  Users,
  MessageSquare,
  Plus,
  Grid,
  CheckCircle2,
} from 'lucide-react';

const communitiesData = [
  {
    id: 1,
    name: "Backpackers India",
    desc: "A community for backpackers and budget travelers across India.",
    members: "18.7K",
    posts: "2.4K",
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=500&q=80",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    featured: true,
    joined: false,
  },
  {
    id: 2,
    name: "Road Trip Enthusiasts",
    desc: "Plan, share and discuss epic road trips across the country.",
    members: "15.3K",
    posts: "1.8K",
    img: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=500&q=80",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    featured: false,
    joined: false,
  },
  {
    id: 3,
    name: "Himalayan Explorers",
    desc: "Explore the Himalayas together. Tips, treks & travel stories.",
    members: "12.1K",
    posts: "1.6K",
    img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=500&q=80",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    featured: false,
    joined: true,
  },
  {
    id: 4,
    name: "Solo Travelers Club",
    desc: "A safe space for solo travelers to connect and share.",
    members: "9.8K",
    posts: "1.2K",
    img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=500&q=80",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80",
    featured: false,
    joined: false,
  },
  {
    id: 5,
    name: "Food & Culture Trails",
    desc: "For food lovers and culture seekers. Share experiences & recommendations.",
    members: "8.7K",
    posts: "1.1K",
    img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=500&q=80",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    featured: false,
    joined: false,
  },
  {
    id: 6,
    name: "Luxury Travel India",
    desc: "Discover and share the best luxury experiences in India.",
    members: "6.9K",
    posts: "843",
    img: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=500&q=80",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    featured: false,
    joined: false,
  },
];

export default function TCommunities() {
  const [communities, setCommunities] = useState(communitiesData);
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('All Categories');
  const [sortBy, setSortBy] = useState('Most Popular');

  // Toggle Join/Joined state
  const handleToggleJoin = (id: number) => {
    setCommunities(
      communities.map((item) =>
        item.id === id ? { ...item, joined: !item.joined } : item
      )
    );
  };

  // Filter based on search query
  const filteredCommunities = communities.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="lg:col-span-9 space-y-6">
      {/* Top Search & Filter Bar */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex flex-col md:flex-row justify-between items-center gap-3">
        {/* Search Bar */}
        <div className="w-full md:flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 flex items-center gap-2">
          <Search size={18} className="text-slate-400" />
          <input
            type="text"
            placeholder="Search communities, topics or members..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent text-xs text-slate-700 focus:outline-none w-full"
          />
        </div>

        {/* Dropdowns & View toggle */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-end">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-700 font-medium focus:outline-none"
          >
            <option>All Categories</option>
            <option>Adventure</option>
            <option>Backpacking</option>
            <option>Luxury</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-700 font-medium focus:outline-none"
          >
            <option>Most Popular</option>
            <option>Newest</option>
            <option>Active Posts</option>
          </select>

          <button className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-100 transition">
            <Grid size={16} />
          </button>
        </div>
      </div>

      {/* Popular Communities Section Header */}
      <div className="flex justify-between items-center px-1">
        <h3 className="font-bold text-slate-900 text-base">Popular Communities</h3>
        <span className="text-blue-600 text-xs font-semibold cursor-pointer hover:underline">
          View All
        </span>
      </div>

      {/* Communities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCommunities.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 flex flex-col justify-between transition hover:shadow-md"
          >
            <div>
              {/* Cover Image & Avatar */}
              <div className="relative h-32">
                <Image
                  src={item.img}
                  alt={item.name}
                  fill
                  unoptimized
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent"></div>

                {item.featured && (
                  <span className="absolute top-3 left-3 bg-blue-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow z-10">
                    FEATURED
                  </span>
                )}

                {/* Community Avatar overlapping cover */}
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-md -bottom-26 left-4 z-10">
                  <Image
                    src={item.avatar}
                    alt={item.name}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Details */}
              <div className="pt-8 px-4 pb-4 space-y-2">
                <div className="flex items-center gap-1.5">
                  <h4 className="font-bold text-slate-900 text-sm">{item.name}</h4>
                  <CheckCircle2 size={14} className="text-blue-600 fill-blue-50" />
                </div>
                <p className="text-slate-500 text-xs leading-relaxed line-clamp-2">
                  {item.desc}
                </p>
              </div>
            </div>

            {/* Stats & Join Button Footer */}
            <div className="px-4 py-3 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between text-xs">
              <div className="flex items-center gap-3 text-slate-500 text-[11px]">
                <span className="flex items-center gap-1">
                  <Users size={13} className="text-slate-400" /> {item.members} Members
                </span>
                <span className="flex items-center gap-1">
                  <MessageSquare size={13} className="text-slate-400" /> {item.posts} Posts
                </span>
              </div>
              <button
                onClick={() => handleToggleJoin(item.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition ${
                  item.joined
                    ? 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                    : 'border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white'
                }`}
              >
                {item.joined ? 'Joined' : 'Join'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Banner: Can't find what you're looking for? */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <Users size={20} />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-sm">
              Can&apos;t find what you&apos;re looking for?
            </h4>
            <p className="text-slate-500 text-xs">
              Create your own community and bring travelers together!
            </p>
          </div>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full text-xs font-semibold flex items-center gap-2 shadow-md transition shrink-0">
          <Plus size={16} strokeWidth={2.5} /> Create Community
        </button>
      </div>
    </div>
  );
}