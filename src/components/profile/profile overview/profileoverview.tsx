"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Bookmark, Star, ArrowRight, Compass, Utensils, Camera, FileText, Globe } from 'lucide-react';

export default function ProfileOverview() {
  return (
    <div className="space-y-6">
      
      {/* Profile Banner & Cover Card */}
      <div className="bg-white rounded-3xl border border-gray-200/80 overflow-hidden shadow-sm">
        <div className="relative h-64 w-full">
          <Image 
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1600" 
            alt="Cover Banner" 
            fill 
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          
          {/* Gallery Mini Previews on Banner */}
          <div className="absolute bottom-4 right-4 hidden sm:flex items-center gap-2">
            {[
              "https://images.unsplash.com/photo-1514222134070-058f5ea8732e",
              "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1",
              "https://images.unsplash.com/photo-1588598122941-b8efd05f333a",
              "https://images.unsplash.com/photo-1593526613704-5f4eaf8d14a4"
            ].map((img, idx) => (
              <div key={idx} className="relative w-14 h-14 rounded-xl overflow-hidden border-2 border-white shadow-md">
                <Image src={img} alt="Trip thumb" fill className="object-cover" />
              </div>
            ))}
            <div className="w-14 h-14 rounded-xl bg-black/60 backdrop-blur-md border-2 border-white flex items-center justify-center text-white font-bold text-xs shadow-md">
              +12
            </div>
          </div>
        </div>

        <div className="px-8 pb-6 relative flex flex-col sm:flex-row justify-between items-start sm:items-end -mt-16 gap-4">
          <div className="flex items-end gap-4">
            <div className="relative w-28 h-28 rounded-full border-4 border-white shadow-lg overflow-hidden bg-white">
              <Image 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400" 
                alt="Nishu" 
                fill 
                className="object-cover" 
              />
            </div>
            <div className="mb-1">
              <div className="flex items-center gap-1.5">
                <h1 className="text-xl font-bold text-gray-900">Nishu</h1>
                <span className="text-sky-500 font-bold text-sm">✓</span>
              </div>
              <p className="text-xs text-sky-600 font-medium">@nishu_travels</p>
              <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-gray-400" /> New Delhi, India
              </p>
            </div>
          </div>

          <button className="px-5 py-2 bg-sky-500 hover:bg-sky-600 text-white rounded-xl text-xs font-semibold shadow-md transition flex items-center gap-1.5 cursor-pointer">
            View Trip Details <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Saved Itineraries Section */}
      <div className="bg-white rounded-3xl border border-gray-200/80 p-6 shadow-sm space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-gray-900 text-base flex items-center gap-2">
            <span>Saved Itineraries</span> <span className="text-xs bg-sky-50 text-sky-600 px-2 py-0.5 rounded-full">6</span>
          </h3>
          <Link href="#" className="text-xs font-semibold text-sky-600 hover:underline flex items-center gap-1">
            View All <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { title: 'Ladakh Adventure', duration: '7 Days', price: '₹ 28,000', rating: '4.8', img: 'https://images.unsplash.com/photo-1581793745862-99fde7bb73d2' },
            { title: 'Goa Beach Vibes', duration: '5 Days', price: '₹ 18,000', rating: '4.6', img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2' },
            { title: 'The Highland Resort', duration: 'Manali • 5 Days', price: '', rating: '4.7', img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945' },
            { title: 'Zostel Manali', duration: 'Manali • 3 Days', price: '', rating: '4.7', img: 'https://images.unsplash.com/photo-1590490360182-c33d57733427' },
            { title: 'Cafe 1947', duration: 'Manali • ₹600', price: '', rating: '4.5', img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4' },
            { title: 'The Rice Bowl', duration: 'Rishikesh • ₹600', price: '', rating: '4.3', img: 'https://images.unsplash.com/photo-1552566626-52f8b828add9' },
          ].map((item, idx) => (
            <div key={idx} className="bg-gray-50 rounded-2xl border border-gray-100 overflow-hidden shadow-xs hover:shadow-md transition group">
              <div className="relative h-36 w-full">
                <Image src={item.img} alt={item.title} fill className="object-cover group-hover:scale-105 transition duration-300" />
                <button className="absolute top-3 right-3 w-7 h-7 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-sky-600 shadow-sm cursor-pointer">
                  <Bookmark className="w-3.5 h-3.5 fill-sky-600" />
                </button>
              </div>
              <div className="p-4 space-y-1">
                <h4 className="font-bold text-gray-900 text-xs">{item.title}</h4>
                <p className="text-[11px] text-gray-500">{item.duration} {item.price && `• ${item.price}`}</p>
                <div className="flex items-center gap-1 text-[11px] text-amber-500 font-bold pt-1">
                  <Star className="w-3 h-3 fill-amber-500" /> {item.rating}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Badges & Achievements */}
      <div className="bg-white rounded-3xl border border-gray-200/80 p-6 shadow-sm space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-gray-900 text-base">Badges & Achievements</h3>
          <Link href="#" className="text-xs font-semibold text-sky-600 hover:underline flex items-center gap-1">
            View All <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          {[
            { title: 'Explorer', desc: '5 Trips', icon: Compass, color: 'text-blue-500 bg-blue-50' },
            { title: 'Foodie', desc: '10 Restaurants', icon: Utensils, color: 'text-rose-500 bg-rose-50' },
            { title: 'Photographer', desc: '50 Photos', icon: Camera, color: 'text-amber-500 bg-amber-50' },
            { title: 'Itinerary Creator', desc: '5 Itineraries', icon: FileText, color: 'text-purple-500 bg-purple-50' },
            { title: 'Globetrotter', desc: '10 Destinations', icon: Globe, color: 'text-sky-500 bg-sky-50' },
          ].map((badge, idx) => {
            const Icon = badge.icon;
            return (
              <div key={idx} className="bg-gray-50 p-4 rounded-2xl border border-gray-100 flex flex-col items-center text-center space-y-2">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${badge.color} shadow-sm`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-xs">{badge.title}</h4>
                  <p className="text-[10px] text-gray-400 mt-0.5">{badge.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Last Trip Journey Overview */}
      <div className="bg-white rounded-3xl border border-gray-200/80 p-6 shadow-sm space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-gray-900 text-base">Last Trip - Manali</h3>
          <span className="text-xs text-gray-500 font-medium">12 May 2025 - 16 May 2025 • 4 Days</span>
        </div>

        <div className="relative h-48 w-full rounded-2xl overflow-hidden shadow-inner">
          <Image src="https://images.unsplash.com/photo-1605648916361-9bc12ad6a56d?auto=format&fit=crop&q=80&w=1200" alt="Manali Trip" fill className="object-cover" />
          <div className="absolute inset-0 bg-black/40 flex items-end p-6">
            <div className="text-white">
              <p className="text-xs uppercase tracking-wider font-semibold text-sky-300">Memorable Expedition</p>
              <h4 className="text-xl font-extrabold">Himalayan Escape & Snow Peaks</h4>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}