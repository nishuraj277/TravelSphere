"use client";

import React from 'react';
import Image from 'next/image';
import { Heart } from 'lucide-react';

export default function Liked({ category }: { category?: string }) {
  return (
    <div className="bg-white rounded-3xl border border-gray-200/80 p-6 shadow-sm space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="font-bold text-gray-900 text-lg">
            {category === 'itineraries' ? 'Liked Itineraries' : 'Liked Community Posts'}
          </h3>
          <p className="text-xs text-gray-500">Posts and itineraries you have appreciated and liked.</p>
        </div>
        <span className="text-xs bg-rose-50 text-rose-600 px-3 py-1 rounded-full font-semibold flex items-center gap-1">
          <Heart className="w-3 h-3 fill-rose-500" /> 142 Liked
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          { title: 'Hidden Waterfall in Himachal', author: 'Aarav Sharma', likes: '342', img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb' },
          { title: 'Golden Hour at Golden Temple', author: 'Simran Kaur', likes: '512', img: 'https://images.unsplash.com/photo-1514222134070-058f5ea8732e' },
        ].map((post, idx) => (
          <div key={idx} className="bg-gray-50 rounded-2xl border border-gray-100 p-4 flex gap-4 items-center">
            <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
              <Image src={post.img} alt={post.title} fill className="object-cover" />
            </div>
            <div className="space-y-1 flex-1">
              <h4 className="font-bold text-gray-900 text-xs">{post.title}</h4>
              <p className="text-[11px] text-gray-400">By {post.author}</p>
              <div className="flex items-center gap-1 text-[11px] text-rose-500 font-semibold pt-1">
                <Heart className="w-3.5 h-3.5 fill-rose-500" /> {post.likes} Likes
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}