"use client";

import React from 'react';
import Image from 'next/image';
import { Bookmark, Star } from 'lucide-react';

export default function Saved() {
  const savedItems = [
    { title: 'Ladakh Adventure Itinerary', category: 'Itinerary', detail: '7 Days • ₹28,000', rating: '4.8', img: 'https://images.unsplash.com/photo-1581793745862-99fde7bb73d2' },
    { title: 'The Fern Residency Amritsar', category: 'Hotel', detail: '₹4,500/night', rating: '4.6', img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945' },
    { title: 'Cafe 1947 Manali', category: 'Restaurant', detail: 'Manali • ₹600 avg', rating: '4.5', img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4' },
    { title: 'Goa Beach Vibes Itinerary', category: 'Itinerary', detail: '5 Days • ₹18,000', rating: '4.6', img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2' },
  ];

  return (
    <div className="bg-white rounded-3xl border border-gray-200/80 p-6 shadow-sm space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="font-bold text-gray-900 text-lg">Saved Bookmarks</h3>
          <p className="text-xs text-gray-500">Hotels, restaurants, and itineraries you have bookmarked.</p>
        </div>
        <span className="text-xs bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full font-semibold">56 Items Saved</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {savedItems.map((item, idx) => (
          <div key={idx} className="bg-gray-50 rounded-2xl border border-gray-100 overflow-hidden shadow-xs hover:shadow-md transition">
            <div className="relative h-36 w-full">
              <Image src={item.img} alt={item.title} fill className="object-cover" />
              <span className="absolute top-3 left-3 bg-sky-500 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow">
                {item.category}
              </span>
              <button className="absolute top-3 right-3 w-7 h-7 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-sky-600 shadow-sm cursor-pointer">
                <Bookmark className="w-3.5 h-3.5 fill-sky-600" />
              </button>
            </div>
            <div className="p-4 space-y-1">
              <h4 className="font-bold text-gray-900 text-xs">{item.title}</h4>
              <p className="text-[11px] text-gray-500">{item.detail}</p>
              <div className="flex items-center gap-1 text-[11px] text-amber-500 font-bold pt-1">
                <Star className="w-3 h-3 fill-amber-500" /> {item.rating}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}