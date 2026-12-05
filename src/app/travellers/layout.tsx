'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Users,
  Compass,
  MessageSquare,
  Bell,
  Bookmark,
  User,
  ChevronRight,
} from 'lucide-react';

export default function TravellersLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  // Dynamic Header Title & Description based on current route path
  const getHeaderInfo = () => {
    switch (pathname) {
      case '/travellers/t-Communities':
        return { title: 'Communities', desc: 'Find your tribe and travel together.' };
      case '/travellers/t-Itineraries':
        return { title: 'Itineraries', desc: 'Discover, create and share perfect travel plans.' };
      case '/travellers/t-Messages':
        return { title: 'Messages', desc: 'Chat and connect with fellow travellers.' };
      case '/travellers/t-Alerts':
        return { title: 'Alerts', desc: 'Stay updated with your latest travel notifications.' };
      case '/travellers/t-Bookmarks':
        return { title: 'Bookmarks', desc: 'Access your saved posts, stays, and itineraries.' };
      case '/travellers/t-Profile':
        return { title: 'Profile', desc: 'Manage your personal details, posts, and travel history.' };
      default:
        return {
          title: 'Feed',
          desc: 'Your travel community, stories, tips & inspiration — all in one place.',
        };
    }
  };

  const headerInfo = getHeaderInfo();

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 font-sans">
      {/* Top Banner (Ab yeh path ke mutabiq change hoga) */}
      <div className="relative bg-slate-900 h-64 overflow-hidden group">
        <Image
          src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=2000&q=80"
          alt="Banner"
          fill
          unoptimized
          className="object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-black/10"></div>

        <div className="absolute top-6 left-6 right-6 xl:left-10 xl:right-10 flex justify-between items-center z-10">
          <div>
            <h1 className="text-5xl font-extrabold text-white tracking-tight drop-shadow-lg">
              {headerInfo.title}
            </h1>
            <p className="text-lg text-white/90 font-medium mt-2 drop-shadow-md">
              {headerInfo.desc}
            </p>
          </div>
        </div>
      </div>

      {/* Main Layout Container with Persistent Sidebar */}
      <div className="max-w-360 mx-auto px-3 sm:px-4 lg:px-6 -mt-16 pb-16 grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-20 items-start">
        {/* Left Sidebar */}
        <div className="lg:col-span-3 space-y-6 sticky top-6">
          <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-3 shadow-xl shadow-slate-200/50 border border-slate-100/80">
            <nav className="space-y-1.5">
              <Link href="/travellers" className="block">
                <div
                  className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    isActive('/travellers')
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
                      : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Home
                      size={20}
                      className={isActive('/travellers') ? 'text-white' : 'text-slate-500'}
                    />
                    <span>Feed</span>
                  </div>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                      isActive('/travellers')
                        ? 'bg-white/25 text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    28
                  </span>
                </div>
              </Link>

              <Link href="/travellers/t-Communities" className="block">
                <div
                  className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    isActive('/travellers/t-Communities')
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
                      : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Users
                      size={20}
                      className={
                        isActive('/travellers/t-Communities')
                          ? 'text-white'
                          : 'text-slate-500'
                      }
                    />
                    <span>Communities</span>
                  </div>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                      isActive('/travellers/t-Communities')
                        ? 'bg-white/25 text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    8
                  </span>
                </div>
              </Link>

              <Link href="/travellers/t-Itineraries" className="block">
                <div
                  className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    isActive('/travellers/t-Itineraries')
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
                      : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Compass
                      size={20}
                      className={
                        isActive('/travellers/t-Itineraries')
                          ? 'text-white'
                          : 'text-slate-500'
                      }
                    />
                    <span>Itineraries</span>
                  </div>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                      isActive('/travellers/t-Itineraries')
                        ? 'bg-white/25 text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    7
                  </span>
                </div>
              </Link>

              <Link href="/travellers/t-Messages" className="block">
                <div
                  className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    isActive('/travellers/t-Messages')
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
                      : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <MessageSquare
                      size={20}
                      className={
                        isActive('/travellers/t-Messages')
                          ? 'text-white'
                          : 'text-slate-500'
                      }
                    />
                    <span>Messages</span>
                  </div>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                      isActive('/travellers/t-Messages')
                        ? 'bg-white/25 text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    6
                  </span>
                </div>
              </Link>

              <Link href="/travellers/t-Alerts" className="block">
                <div
                  className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    isActive('/travellers/t-Alerts')
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
                      : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Bell
                      size={20}
                      className={
                        isActive('/travellers/t-Alerts')
                          ? 'text-white'
                          : 'text-slate-500'
                      }
                    />
                    <span>Alerts</span>
                  </div>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                      isActive('/travellers/t-Alerts')
                        ? 'bg-white/25 text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    7
                  </span>
                </div>
              </Link>

              <Link href="/travellers/t-Bookmarks" className="block">
                <div
                  className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    isActive('/travellers/t-Bookmarks')
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
                      : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Bookmark
                      size={20}
                      className={
                        isActive('/travellers/t-Bookmarks')
                          ? 'text-white'
                          : 'text-slate-500'
                      }
                    />
                    <span>Bookmarks</span>
                  </div>
                  <ChevronRight
                    size={16}
                    className={
                      isActive('/travellers/t-Bookmarks')
                        ? 'text-white'
                        : 'text-slate-400'
                    }
                  />
                </div>
              </Link>

              <Link href="/travellers/t-Profile" className="block">
                <div
                  className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    isActive('/travellers/t-Profile')
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
                      : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <User
                      size={20}
                      className={
                        isActive('/travellers/t-Profile')
                          ? 'text-white'
                          : 'text-slate-500'
                      }
                    />
                    <span>Profile</span>
                  </div>
                  <ChevronRight
                    size={16}
                    className={
                      isActive('/travellers/t-Profile')
                        ? 'text-white'
                        : 'text-slate-400'
                    }
                  />
                </div>
              </Link>
            </nav>
          </div>
        </div>

        {/* Right Content Area */}
        <div className="lg:col-span-9 w-full">{children}</div>
      </div>
    </div>
  );
}