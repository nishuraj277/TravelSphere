"use client";

import React from 'react';
import { MapPin, Compass, Bookmark, Users, UserPlus } from 'lucide-react';

export default function ProfileStats() {
  const stats = [
    { label: 'Trips', count: '12', icon: MapPin, color: 'text-blue-500 bg-blue-50' },
    { label: 'Itineraries', count: '18', icon: Compass, color: 'text-sky-500 bg-sky-50' },
    { label: 'Saved', count: '56', icon: Bookmark, color: 'text-indigo-500 bg-indigo-50' },
    { label: 'Followers', count: '2.4K', icon: Users, color: 'text-purple-500 bg-purple-50' },
    { label: 'Following', count: '312', icon: UserPlus, color: 'text-emerald-500 bg-emerald-50' },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
      {stats.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <div key={i} className="bg-white p-4 rounded-2xl border border-gray-200/80 shadow-xs flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-base">{stat.count}</h4>
              <p className="text-[11px] text-gray-400 font-medium">{stat.label}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}