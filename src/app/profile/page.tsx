"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Compass,
  Heart,
  Bookmark,
  Settings,
  Edit3,
  MapPin,
  Award,
  FileText,
  Home,
  LogOut,
} from 'lucide-react';

// Sub-components import kar rahe hain
import ProfileOverview from '@/components/profile/profile overview/profileoverview';
import MyTrip from '@/components/profile/my trips/mytrip';
import Saved from '@/components/profile/saved/saved';
import Liked from '@/components/profile/liked/liked';
import Achievements from '@/components/profile/achievements/achievements';
import Setting from '@/components/profile/setting/setting';

export default function ProfileMainPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('Overview');

  const handleLogout = () => {
    localStorage.removeItem('peacely_logged_user');
    window.dispatchEvent(new Event('storage'));
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-gray-800 flex pt-4 relative">
      {/* ================= Left Sidebar ================= */}
      <aside className="w-72 bg-white border-r border-gray-200/80 flex-col justify-between hidden lg:flex sticky top-4 h-[calc(100vh-16px)] ml-4">
        <div>
          {/* Back to Home Button at Top of Sidebar */}
          <div className="px-6 pt-3 pb-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gray-100 hover:bg-sky-50 text-gray-600 hover:text-sky-600 text-xs font-semibold transition-all shadow-sm border border-gray-200 hover:border-sky-200 w-full justify-center"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
          </div>

          {/* User Profile Summary in Sidebar */}
          <div className="p-6 text-center border-b border-gray-100">
            <div className="relative w-20 h-20 mx-auto mb-3">
              <Image
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300"
                alt="Nishu Profile"
                fill
                className="rounded-full object-cover shadow-md border-2 border-sky-500"
              />
              <span className="absolute bottom-0 right-0 w-5 h-5 bg-sky-500 border-2 border-white rounded-full flex items-center justify-center text-[10px] text-white">
                ✓
              </span>
            </div>
            <h2 className="font-bold text-gray-900 text-base">Nishu</h2>
            <p className="text-xs text-sky-600 font-medium">@nishu_travels</p>
            <p className="text-[11px] text-gray-400 flex items-center justify-center gap-1 mt-1">
              <MapPin className="w-3 h-3" /> New Delhi, India
            </p>
            <p className="text-xs text-gray-600 mt-3 px-2 leading-relaxed italic">
              &ldquo;Traveling feeds my soul. Exploring new places, meeting new people and collecting beautiful memories. 🌍✈️&rdquo;
            </p>

            <div className="flex gap-2 mt-4">
              <button
                onClick={() => setActiveTab('Settings')}
                className="flex-1 py-1.5 bg-sky-500 hover:bg-sky-600 text-white rounded-xl text-xs font-semibold shadow-sm transition flex items-center justify-center gap-1 cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" /> Edit Profile
              </button>
              <button
                onClick={() => setActiveTab('Settings')}
                className="p-2 border border-gray-200 hover:bg-gray-50 rounded-xl text-gray-600 transition cursor-pointer"
              >
                <Settings className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Sidebar Navigation Links */}
          <nav className="p-4 space-y-1">
            {[
              { name: 'Overview', icon: Compass },
              { name: 'My Trips', icon: MapPin },
              { name: 'Saved', icon: Bookmark },
              { name: 'Liked Posts', icon: Heart },
              { name: 'Liked Itineraries', icon: FileText },
              { name: 'Achievements', icon: Award },
              { name: 'Settings', icon: Settings },
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.name;
              return (
                <button
                  key={item.name}
                  onClick={() => setActiveTab(item.name)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-sky-50 text-sky-600 shadow-xs'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 ${
                      isActive ? 'text-sky-500' : 'text-gray-400'
                    }`}
                  />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Sidebar Logout Button */}
        <div className="p-4 m-4">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-xl text-xs font-semibold border border-rose-200 transition-all cursor-pointer shadow-xs"
          >
            <LogOut className="w-4 h-4" />
            <span>Log Out</span>
          </button>
        </div>
      </aside>

      {/* ================= Main Content Area ================= */}
      <main className="flex-1 p-6 lg:p-8 space-y-6 overflow-y-auto">
        {activeTab === 'Overview' && <ProfileOverview />}
        {activeTab === 'My Trips' && <MyTrip />}
        {activeTab === 'Saved' && <Saved />}
        {activeTab === 'Liked Posts' && <Liked category="posts" />}
        {activeTab === 'Liked Itineraries' && <Liked category="itineraries" />}
        {activeTab === 'Achievements' && <Achievements />}
        {activeTab === 'Settings' && <Setting />}
      </main>
    </div>
  );
}