"use client";

import React from 'react';
import Image from 'next/image';
import { Calendar } from 'lucide-react';

export default function MyTrip() {
  const trips = [
    { title: 'Manali Snow Expedition', date: 'May 2025', duration: '4 Days', img: 'https://images.unsplash.com/photo-1605648916361-9bc12ad6a56d' },
    { title: 'Goa Coastal Vibes', date: 'Jan 2024', duration: '5 Days', img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2' },
    { title: 'Rishikesh Spiritual Retreat', date: 'Nov 2023', duration: '3 Days', img: 'https://images.unsplash.com/photo-1588598122941-b8efd05f333a' },
    { title: 'Ladakh Mountain Pass', date: 'Aug 2024', duration: '7 Days', img: 'https://images.unsplash.com/photo-1581793745862-99fde7bb73d2' },
  ];

  return (
    <div className="bg-white rounded-3xl border border-gray-200/80 p-6 shadow-sm space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="font-bold text-gray-900 text-lg">My Travel History</h3>
          <p className="text-xs text-gray-500">All your completed and verified trips in one place.</p>
        </div>
        <span className="text-xs bg-blue-50 text-blue-600 px-3 py-1 rounded-full font-semibold">12 Total Trips</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {trips.map((trip, idx) => (
          <div key={idx} className="bg-gray-50 rounded-2xl border border-gray-100 overflow-hidden shadow-xs flex flex-col justify-between group hover:shadow-md transition">
            <div className="relative h-44 w-full">
              <Image src={trip.img} alt={trip.title} fill className="object-cover group-hover:scale-105 transition duration-300" />
              <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-semibold text-white">
                {trip.date}
              </div>
            </div>
            <div className="p-4 flex justify-between items-center">
              <div>
                <h4 className="font-bold text-gray-900 text-sm">{trip.title}</h4>
                <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-sky-500" /> {trip.duration}
                </p>
              </div>
              <button className="px-3 py-1.5 bg-sky-50 hover:bg-sky-100 text-sky-600 rounded-xl text-xs font-semibold transition cursor-pointer">
                View Log
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}