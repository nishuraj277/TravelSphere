"use client";

import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function Setting() {
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-3xl">
      {saved && (
        <div className="flex items-center gap-2 bg-emerald-500 text-white px-4 py-3 rounded-2xl text-xs font-semibold shadow-md animate-bounce">
          <CheckCircle2 className="w-4 h-4" /> Settings updated successfully!
        </div>
      )}

      <div className="bg-white rounded-3xl border border-gray-200/80 p-6 shadow-sm space-y-6">
        <div>
          <h3 className="font-bold text-gray-900 text-lg">Account Settings</h3>
          <p className="text-xs text-gray-500">Update your profile details and security preferences.</p>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name</label>
              <input type="text" defaultValue="Nishu" className="w-full px-4 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-sky-500" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Username / Handle</label>
              <input type="text" defaultValue="@nishu_travels" className="w-full px-4 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-sky-500" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Bio</label>
            <textarea rows={3} defaultValue="Traveling feeds my soul. Exploring new places, meeting new people and collecting beautiful memories. 🌍✈️" className="w-full px-4 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-sky-500" />
          </div>

          <button type="submit" className="px-6 py-2.5 bg-sky-500 hover:bg-sky-600 text-white rounded-xl text-xs font-semibold shadow-md transition cursor-pointer">
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}