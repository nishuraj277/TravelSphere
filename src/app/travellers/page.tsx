'use client';

import React from 'react';
import Image from 'next/image';
import {
  Image as ImageIcon,
  Calendar,
  MapPin,
  BarChart2,
  Heart,
  MessageSquare,
  Share2,
  Bookmark as BookmarkOutline,
  MoreHorizontal,
  Plus,
} from 'lucide-react';

interface StoryAvatarProps {
  name: string;
  img: string;
  active?: boolean;
}

interface PostOptionProps {
  icon: React.ReactNode;
  label: string;
}

interface CommunityItemProps {
  img: string;
  name: string;
  members: string;
}

export default function TravellersPage() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Main Feed Column */}
      <div className="lg:col-span-8 space-y-6">
        {/* Stories Section */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-slate-900 text-base">Stories</h3>
            <span className="text-blue-600 text-xs font-semibold cursor-pointer hover:underline">
              View All
            </span>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none">
            <StoryAdd />
            <StoryAvatar
              name="Ananya"
              img="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
            />
            <StoryAvatar
              name="Rohit"
              img="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
              active
            />
            <StoryAvatar
              name="Mehak"
              img="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80"
            />
          </div>
        </div>

        {/* Create Post Box */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0">
              <Image
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80"
                alt="User"
                fill
                unoptimized
                className="object-cover"
              />
            </div>
            <div className="flex-1 bg-slate-50 border border-slate-200 rounded-full px-4 py-2.5 text-slate-400 text-sm">
              What&apos;s on your mind, traveller?
            </div>
          </div>
          <div className="flex justify-between items-center mt-4 pt-3 border-t border-slate-100 px-2">
            <PostOption
              icon={<ImageIcon size={18} className="text-emerald-500" />}
              label="Photo/Video"
            />
            <PostOption
              icon={<Calendar size={18} className="text-blue-500" />}
              label="Itinerary"
            />
            <PostOption
              icon={<MapPin size={18} className="text-rose-500" />}
              label="Check-in"
            />
            <PostOption
              icon={<BarChart2 size={18} className="text-amber-500" />}
              label="Poll"
            />
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-1.5 rounded-full text-xs font-semibold shadow-md transition">
              Post
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-6 border-b border-slate-200 px-2 text-sm font-semibold text-slate-500">
          <button className="text-blue-600 border-b-2 border-blue-600 pb-3 flex items-center gap-2">
            ✨ For You
          </button>
          <button className="pb-3 hover:text-slate-800 flex items-center gap-2">
            👥 Following
          </button>
          <button className="pb-3 hover:text-slate-800 flex items-center gap-2">
            🔥 Trending
          </button>
          <button className="pb-3 hover:text-slate-800 flex items-center gap-2">
            📍 Nearby You
          </button>
        </div>

        {/* Post Card */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 space-y-4">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-3">
              <div className="relative w-11 h-11 rounded-full overflow-hidden shrink-0">
                <Image
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
                  alt="Ananya"
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h4 className="font-bold text-slate-900 text-sm">Ananya Sharma</h4>
                  <span className="text-blue-600 text-xs">✔</span>
                </div>
                <p className="text-slate-400 text-xs">Ladakh, India • 2h ago</p>
              </div>
            </div>
            <button className="text-slate-400 hover:text-slate-600">
              <MoreHorizontal size={20} />
            </button>
          </div>
          <p className="text-slate-700 text-sm leading-relaxed">
            The sunrise at Pangong Lake is something words can&apos;t describe. Pure magic! ✨
          </p>
          <div className="relative rounded-2xl overflow-hidden h-80 w-full">
            <Image
              src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80"
              alt="Pangong"
              fill
              unoptimized
              className="object-cover"
            />
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-slate-500 text-xs font-medium">
            <button className="flex items-center gap-1.5 text-rose-500 hover:bg-rose-50 px-3 py-1.5 rounded-full">
              <Heart size={18} fill="currentColor" /> 1.2K
            </button>
            <button className="flex items-center gap-1.5 hover:bg-slate-50 px-3 py-1.5 rounded-full">
              <MessageSquare size={18} /> 48
            </button>
            <button className="flex items-center gap-1.5 hover:bg-slate-50 px-3 py-1.5 rounded-full">
              <Share2 size={18} /> Share
            </button>
            <button className="hover:bg-slate-50 p-2 rounded-full">
              <BookmarkOutline size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Right Sidebar Column */}
      <div className="lg:col-span-4 space-y-6">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <h3 className="font-bold text-slate-900 text-sm mb-4">Explore Communities</h3>
          <CommunityItem
            img="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=100&q=80"
            name="Himalayan Explorers"
            members="12.4K Members"
          />
        </div>
      </div>
    </div>
  );
}

function StoryAdd() {
  return (
    <div className="flex flex-col items-center gap-1.5 cursor-pointer shrink-0">
      <div className="w-14 h-14 rounded-full border-2 border-dashed border-blue-400 flex items-center justify-center text-blue-600 bg-blue-50/50">
        <Plus size={22} />
      </div>
      <span className="text-xs font-medium text-slate-600">Add Story</span>
    </div>
  );
}

function StoryAvatar({ name, img, active }: StoryAvatarProps) {
  return (
    <div className="flex flex-col items-center gap-1.5 cursor-pointer shrink-0">
      <div
        className={`w-14 h-14 rounded-full p-0.5 ${
          active
            ? 'bg-linear-to-tr from-amber-500 to-rose-500'
            : 'bg-linear-to-tr from-blue-500 to-indigo-500'
        }`}
      >
        <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-white">
          <Image src={img} alt={name} fill unoptimized className="object-cover" />
        </div>
      </div>
      <span className="text-xs font-bold text-slate-800">{name}</span>
    </div>
  );
}

function PostOption({ icon, label }: PostOptionProps) {
  return (
    <div className="flex items-center gap-2 cursor-pointer hover:bg-slate-50 px-3 py-1.5 rounded-full text-xs font-semibold text-slate-600">
      {icon}
      <span>{label}</span>
    </div>
  );
}

function CommunityItem({ img, name, members }: CommunityItemProps) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2.5">
        <div className="relative w-9 h-9 rounded-xl overflow-hidden shrink-0">
          <Image src={img} alt={name} fill unoptimized className="object-cover" />
        </div>
        <div>
          <h4 className="text-xs font-bold text-slate-900">{name}</h4>
          <p className="text-[10px] text-slate-400">{members}</p>
        </div>
      </div>
      <button className="border border-slate-200 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
        Join
      </button>
    </div>
  );
}