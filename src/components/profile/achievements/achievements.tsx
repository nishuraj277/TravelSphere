"use client";

import React from 'react';
import { Compass, Utensils, Camera, FileText, Globe, Award, CheckCircle2 } from 'lucide-react';

export default function Achievements() {
  const badges = [
    { title: 'Explorer', desc: 'Completed 5 major trips across India', icon: Compass, color: 'text-blue-500 bg-blue-50', unlocked: true },
    { title: 'Foodie', desc: 'Tried local delicacies at 10 restaurants', icon: Utensils, color: 'text-rose-500 bg-rose-50', unlocked: true },
    { title: 'Photographer', desc: 'Uploaded 50 high-res travel photos', icon: Camera, color: 'text-amber-500 bg-amber-50', unlocked: true },
    { title: 'Itinerary Creator', desc: 'Published 5 public custom itineraries', icon: FileText, color: 'text-purple-500 bg-purple-50', unlocked: true },
    { title: 'Globetrotter', desc: 'Explored 10 unique tourist destinations', icon: Globe, color: 'text-sky-500 bg-sky-50', unlocked: true },
    { title: 'Master Reviewer', desc: 'Wrote 20 verified hotel & stay reviews', icon: Award, color: 'text-gray-400 bg-gray-100', unlocked: false },
  ];

  return (
    <div className="bg-white rounded-3xl border border-gray-200/80 p-6 shadow-sm space-y-6">
      <div>
        <h3 className="font-bold text-gray-900 text-lg">Badges & Achievements</h3>
        <p className="text-xs text-gray-500">Unlock special badges as you explore and contribute to TravelPeacely.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {badges.map((b, idx) => {
          const Icon = b.icon;
          return (
            <div key={idx} className={`p-5 rounded-2xl border ${b.unlocked ? 'bg-gray-50 border-gray-100' : 'bg-gray-50/40 border-dashed border-gray-200 opacity-60'} flex items-start gap-4`}>
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${b.color} shadow-sm flex-shrink-0`}>
                <Icon className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <h4 className="font-bold text-gray-900 text-xs">{b.title}</h4>
                  {b.unlocked && <CheckCircle2 className="w-3.5 h-3.5 text-sky-500" />}
                </div>
                <p className="text-[11px] text-gray-500 leading-relaxed">{b.desc}</p>
                <p className={`text-[10px] font-semibold pt-1 ${b.unlocked ? 'text-sky-600' : 'text-gray-400'}`}>
                  {b.unlocked ? 'Unlocked ✓' : 'Locked'}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}