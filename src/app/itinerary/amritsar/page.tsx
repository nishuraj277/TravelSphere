import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  MapPin,
  Calendar,
  Users,
  Zap,
  Bookmark,
  Sparkles,
  Hotel,
  Utensils,
  Lightbulb,
  Camera,
  Compass,
  Navigation,
  Check,
  Star,
  ArrowRight,
  Heart,
} from 'lucide-react';

export default function AmritsarItineraryPage() {
  return (
    <div className="bg-[#f8f9fa] text-gray-800 antialiased min-h-screen">
      {/* Hero Section */}
      <div
        className="relative w-full h-110 bg-cover bg-center flex flex-col justify-between"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1514222134070-058f5ea8732e?auto=format&fit=crop&q=80&w=1920')`,
        }}
      >
        {/* Top Nav Info */}
        <div className="max-w-7xl mx-auto w-full px-6 pt-6 flex justify-between items-center text-white">
          <div className="flex items-center gap-1.5 bg-black/30 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-medium border border-white/10">
            <MapPin className="w-3.5 h-3.5 text-amber-400" />
            Punjab, India
          </div>
        </div>

        {/* Hero Content Middle */}
        <div className="max-w-7xl mx-auto w-full px-6 flex flex-col md:flex-row justify-between items-end pb-8 gap-6">
          <div className="text-white max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight drop-shadow-md">
              Amritsar
            </h1>
            <p className="text-xl md:text-2xl italic font-light text-amber-200 mt-1 drop-shadow">
              The Golden City
            </p>
            <p className="text-sm md:text-base text-gray-200 mt-3 font-normal drop-shadow">
              Spiritual. Historical. Vibrant. Unforgettable.
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-4">
              {['Heritage', 'Spiritual', 'Food', 'Culture', 'Family Friendly'].map(
                (tag, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-black/40 backdrop-blur-md border border-white/20 rounded-full text-xs font-medium"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </div>

          {/* Quote Widget */}
          <div className="hidden lg:flex flex-col bg-black/40 backdrop-blur-md border border-white/15 p-5 rounded-2xl max-w-xs text-white shadow-xl">
            <p className="text-xs italic text-gray-200 leading-relaxed">
              “Some places don&apos;t just stay in your memories, they stay in your heart.”
            </p>
            <div className="flex items-center gap-2 mt-3 pt-3 border-t border-white/10">
              <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
              <span className="text-[11px] text-gray-300 font-medium">
                Experience the peace, pride and culture of Amritsar.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Secondary Navigation Menu Bar */}
      <div className="sticky top-0 z-30 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center overflow-x-auto no-scrollbar py-3">
          <div className="flex items-center gap-2 md:gap-4 whitespace-nowrap">
            <button className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 text-white rounded-full text-sm font-medium shadow-sm transition">
              <Calendar className="w-4 h-4" /> Itinerary
            </button>
            <button className="flex items-center gap-1.5 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-full text-sm font-medium transition">
              <Sparkles className="w-4 h-4" /> Things to Do
            </button>
            <button className="flex items-center gap-1.5 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-full text-sm font-medium transition">
              <Hotel className="w-4 h-4" /> Stay
            </button>
            <button className="flex items-center gap-1.5 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-full text-sm font-medium transition">
              <Utensils className="w-4 h-4" /> Food
            </button>
            <button className="flex items-center gap-1.5 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-full text-sm font-medium transition">
              <Navigation className="w-4 h-4" /> How to Reach
            </button>
            <button className="flex items-center gap-1.5 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-full text-sm font-medium transition">
              <Lightbulb className="w-4 h-4" /> Travel Tips
            </button>
            <button className="flex items-center gap-1.5 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-full text-sm font-medium transition">
              <Camera className="w-4 h-4" /> Photos
            </button>
            <button className="flex items-center gap-1.5 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-full text-sm font-medium transition">
              <MapPin className="w-4 h-4" /> Nearby Places
            </button>
          </div>

          <button className="hidden lg:flex items-center gap-2 px-4 py-2 border border-blue-600 text-blue-600 hover:bg-blue-50 rounded-full text-sm font-semibold transition whitespace-nowrap">
            <Bookmark className="w-4 h-4" /> Save Itinerary
          </button>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Columns (Itinerary & Overview) */}
        <div className="lg:col-span-2 space-y-8">
          {/* Trip Overview Card */}
          <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Compass className="w-5 h-5 text-blue-600" />
              <h2 className="text-xl font-bold text-gray-900">Trip Overview</h2>
            </div>

            <p className="text-gray-600 text-sm leading-relaxed">
              A perfect 3-day itinerary to explore the spiritual charm, rich history and delicious food of Amritsar. This itinerary covers the Golden Temple, Wagah Border, heritage sites, local markets and the best of Punjabi cuisine.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium">3 Days</p>
                  <p className="text-xs font-semibold text-gray-900">Recommended</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center text-green-600 font-bold">
                  ₹
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium">₹ 12,000</p>
                  <p className="text-xs font-semibold text-gray-900">
                    Estimated Budget{' '}
                    <span className="text-[10px] text-gray-400 font-normal">
                      (per person)
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-900">Family, Friends</p>
                  <p className="text-[11px] text-gray-500 font-normal">
                    Couple, Solo{' '}
                    <span className="block text-[10px] text-gray-400">
                      Suitable For
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-900">Moderate</p>
                  <p className="text-xs text-gray-500 font-medium">Travel Pace</p>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Itinerary Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-blue-600" />
              <h2 className="text-xl font-bold text-gray-900">Detailed Itinerary</h2>
            </div>

            {/* DAY 1 */}
            <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden">
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 bg-blue-600 text-white rounded-lg text-xs font-bold">
                    Day 1
                  </span>
                  <h3 className="font-bold text-gray-900">Spiritual Amritsar</h3>
                </div>
                <span className="text-xs text-gray-500 font-medium">
                  Explore • Pray • Feel the Peace
                </span>
              </div>

              <div className="p-6 relative space-y-8">
                <div className="absolute left-9 top-6 bottom-6 w-0.5 bg-blue-100"></div>

                {/* Day 1 - Item 1 */}
                <div className="relative flex gap-6">
                  <div className="w-6 h-6 rounded-full bg-blue-600 border-4 border-white shadow-sm z-10 shrink-0 mt-1"></div>
                  <div className="flex-1 bg-gray-50/60 rounded-xl p-4 border border-gray-100 flex flex-col md:flex-row gap-4 justify-between items-start">
                    <div className="space-y-1">
                      <h4 className="font-bold text-gray-900 text-base">
                        Golden Temple (Harmandir Sahib)
                      </h4>
                      <p className="text-xs font-semibold text-blue-600">
                        6:00 AM - 9:00 AM
                      </p>
                      <p className="text-xs text-gray-600 leading-relaxed mt-2">
                        Start your journey with the divine blessings at the most iconic spiritual site in India. Experience the peaceful atmosphere and don&apos;t miss the langar (community kitchen).
                      </p>
                    </div>
                    <div className="flex items-start gap-3 w-full md:w-auto">
                      <div className="relative w-24 h-20 rounded-lg overflow-hidden shrink-0 shadow-sm">
                        <Image
                          src="https://images.unsplash.com/photo-1514222134070-058f5ea8732e?auto=format&fit=crop&q=80&w=300"
                          alt="Golden Temple"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <button className="text-gray-400 hover:text-gray-600">
                        <MapPin className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Day 1 - Item 2 */}
                <div className="relative flex gap-6">
                  <div className="w-6 h-6 rounded-full bg-blue-600 border-4 border-white shadow-sm z-10 shrink-0 mt-1"></div>
                  <div className="flex-1 bg-gray-50/60 rounded-xl p-4 border border-gray-100 flex flex-col md:flex-row gap-4 justify-between items-start">
                    <div className="space-y-1">
                      <h4 className="font-bold text-gray-900 text-base">
                        Jallianwala Bagh
                      </h4>
                      <p className="text-xs font-semibold text-blue-600">
                        10:00 AM - 12:00 PM
                      </p>
                      <p className="text-xs text-gray-600 leading-relaxed mt-2">
                        Pay your respects at this historic site and learn about India&apos;s freedom struggle.
                      </p>
                    </div>
                    <div className="flex items-start gap-3 w-full md:w-auto">
                      <div className="relative w-24 h-20 rounded-lg overflow-hidden shrink-0 shadow-sm">
                        <Image
                          src="https://images.unsplash.com/photo-1588598122941-b8efd05f333a?auto=format&fit=crop&q=80&w=300"
                          alt="Jallianwala Bagh"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <button className="text-gray-400 hover:text-gray-600">
                        <MapPin className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Day 1 - Item 3 */}
                <div className="relative flex gap-6">
                  <div className="w-6 h-6 rounded-full bg-blue-600 border-4 border-white shadow-sm z-10 shrink-0 mt-1"></div>
                  <div className="flex-1 bg-gray-50/60 rounded-xl p-4 border border-gray-100 flex flex-col md:flex-row gap-4 justify-between items-start">
                    <div className="space-y-1">
                      <h4 className="font-bold text-gray-900 text-base">
                        Partition Museum
                      </h4>
                      <p className="text-xs font-semibold text-blue-600">
                        1:00 PM - 3:00 PM
                      </p>
                      <p className="text-xs text-gray-600 leading-relaxed mt-2">
                        Discover the emotional stories and untold history of the partition.
                      </p>
                    </div>
                    <div className="flex items-start gap-3 w-full md:w-auto">
                      <div className="relative w-24 h-20 rounded-lg overflow-hidden shrink-0 shadow-sm">
                        <Image
                          src="https://images.unsplash.com/photo-1593526613704-5f4eaf8d14a4?auto=format&fit=crop&q=80&w=300"
                          alt="Partition Museum"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <button className="text-gray-400 hover:text-gray-600">
                        <MapPin className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* DAY 2 */}
            <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden">
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 bg-blue-600 text-white rounded-lg text-xs font-bold">
                    Day 2
                  </span>
                  <h3 className="font-bold text-gray-900">Culture & Patriotism</h3>
                </div>
                <span className="text-xs text-gray-500 font-medium">
                  Heritage • Patriotism • Local Vibes
                </span>
              </div>

              <div className="p-6 relative space-y-8">
                <div className="absolute left-9 top-6 bottom-6 w-0.5 bg-blue-100"></div>

                <div className="relative flex gap-6">
                  <div className="w-6 h-6 rounded-full bg-blue-600 border-4 border-white shadow-sm z-10 shrink-0 mt-1"></div>
                  <div className="flex-1 bg-gray-50/60 rounded-xl p-4 border border-gray-100 flex flex-col md:flex-row gap-4 justify-between items-start">
                    <div className="space-y-1">
                      <h4 className="font-bold text-gray-900 text-base">Wagah Border</h4>
                      <p className="text-xs font-semibold text-blue-600">
                        3:00 PM - 6:00 PM
                      </p>
                      <p className="text-xs text-gray-600 leading-relaxed mt-2">
                        Witness the famous Beating Retreat Ceremony - a must-see experience full of energy, patriotism and pride.
                      </p>
                    </div>
                    <div className="flex items-start gap-3 w-full md:w-auto">
                      <div className="relative w-24 h-20 rounded-lg overflow-hidden shrink-0 shadow-sm">
                        <Image
                          src="https://images.unsplash.com/photo-1628744448840-55bdb2497bd4?auto=format&fit=crop&q=80&w=300"
                          alt="Wagah Border"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <button className="text-gray-400 hover:text-gray-600">
                        <MapPin className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="relative flex gap-6">
                  <div className="w-6 h-6 rounded-full bg-blue-600 border-4 border-white shadow-sm z-10 shrink-0 mt-1"></div>
                  <div className="flex-1 bg-gray-50/60 rounded-xl p-4 border border-gray-100 flex flex-col md:flex-row gap-4 justify-between items-start">
                    <div className="space-y-1">
                      <h4 className="font-bold text-gray-900 text-base">
                        Gobindgarh Fort
                      </h4>
                      <p className="text-xs font-semibold text-blue-600">
                        10:00 AM - 1:00 PM
                      </p>
                      <p className="text-xs text-gray-600 leading-relaxed mt-2">
                        Explore the beautifully restored fort with museums, light & sound shows and Punjabi culture experiences.
                      </p>
                    </div>
                    <div className="flex items-start gap-3 w-full md:w-auto">
                      <div className="relative w-24 h-20 rounded-lg overflow-hidden shrink-0 shadow-sm">
                        <Image
                          src="https://images.unsplash.com/photo-1599661046289-e31898f46a71?auto=format&fit=crop&q=80&w=300"
                          alt="Gobindgarh Fort"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <button className="text-gray-400 hover:text-gray-600">
                        <MapPin className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="relative flex gap-6">
                  <div className="w-6 h-6 rounded-full bg-blue-600 border-4 border-white shadow-sm z-10 shrink-0 mt-1"></div>
                  <div className="flex-1 bg-gray-50/60 rounded-xl p-4 border border-gray-100 flex flex-col md:flex-row gap-4 justify-between items-start">
                    <div className="space-y-1">
                      <h4 className="font-bold text-gray-900 text-base">
                        Local Markets (Hall Bazaar)
                      </h4>
                      <p className="text-xs font-semibold text-blue-600">
                        6:30 PM - 9:00 PM
                      </p>
                      <p className="text-xs text-gray-600 leading-relaxed mt-2">
                        Shop for traditional Punjabi suits, phulkari, juttis and souvenirs.
                      </p>
                    </div>
                    <div className="flex items-start gap-3 w-full md:w-auto">
                      <div className="relative w-24 h-20 rounded-lg overflow-hidden shrink-0 shadow-sm">
                        <Image
                          src="https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&q=80&w=300"
                          alt="Hall Bazaar"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <button className="text-gray-400 hover:text-gray-600">
                        <MapPin className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* DAY 3 */}
            <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden">
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 bg-blue-600 text-white rounded-lg text-xs font-bold">
                    Day 3
                  </span>
                  <h3 className="font-bold text-gray-900">
                    Food, Local Life & Nearby Gems
                  </h3>
                </div>
                <span className="text-xs text-gray-500 font-medium">
                  Food • Relax • Explore
                </span>
              </div>

              <div className="p-6 relative space-y-8">
                <div className="absolute left-9 top-6 bottom-6 w-0.5 bg-blue-100"></div>

                <div className="relative flex gap-6">
                  <div className="w-6 h-6 rounded-full bg-blue-600 border-4 border-white shadow-sm z-10 shrink-0 mt-1"></div>
                  <div className="flex-1 bg-gray-50/60 rounded-xl p-4 border border-gray-100 flex flex-col md:flex-row gap-4 justify-between items-start">
                    <div className="space-y-1">
                      <h4 className="font-bold text-gray-900 text-base">
                        Punjabi Food Trail
                      </h4>
                      <p className="text-xs font-semibold text-blue-600">
                        9:00 AM - 1:00 PM
                      </p>
                      <p className="text-xs text-gray-600 leading-relaxed mt-2">
                        Try Amritsari kulcha, lassi, chole, makki di roti, sarson da saag and more at local eateries.
                      </p>
                    </div>
                    <div className="flex items-start gap-3 w-full md:w-auto">
                      <div className="relative w-24 h-20 rounded-lg overflow-hidden shrink-0 shadow-sm">
                        <Image
                          src="https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=300"
                          alt="Punjabi Food"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <button className="text-gray-400 hover:text-gray-600">
                        <MapPin className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="relative flex gap-6">
                  <div className="w-6 h-6 rounded-full bg-blue-600 border-4 border-white shadow-sm z-10 shrink-0 mt-1"></div>
                  <div className="flex-1 bg-gray-50/60 rounded-xl p-4 border border-gray-100 flex flex-col md:flex-row gap-4 justify-between items-start">
                    <div className="space-y-1">
                      <h4 className="font-bold text-gray-900 text-base">
                        Visit Ram Tirath (Optional)
                      </h4>
                      <p className="text-xs font-semibold text-blue-600">
                        2:00 PM - 4:00 PM
                      </p>
                      <p className="text-xs text-gray-600 leading-relaxed mt-2">
                        A peaceful religious site located a short drive from the city.
                      </p>
                    </div>
                    <div className="flex items-start gap-3 w-full md:w-auto">
                      <div className="relative w-24 h-20 rounded-lg overflow-hidden shrink-0 shadow-sm">
                        <Image
                          src="https://images.unsplash.com/photo-1605648916361-9bc12ad6a56d?auto=format&fit=crop&q=80&w=300"
                          alt="Ram Tirath"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <button className="text-gray-400 hover:text-gray-600">
                        <MapPin className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="relative flex gap-6">
                  <div className="w-6 h-6 rounded-full bg-blue-600 border-4 border-white shadow-sm z-10 shrink-0 mt-1"></div>
                  <div className="flex-1 bg-gray-50/60 rounded-xl p-4 border border-gray-100 flex flex-col md:flex-row gap-4 justify-between items-start">
                    <div className="space-y-1">
                      <h4 className="font-bold text-gray-900 text-base">
                        Relax & Departure
                      </h4>
                      <p className="text-xs font-semibold text-blue-600">Evening</p>
                      <p className="text-xs text-gray-600 leading-relaxed mt-2">
                        Spend some free time, pick up last-minute souvenirs and head back with beautiful memories.
                      </p>
                    </div>
                    <div className="flex items-start gap-3 w-full md:w-auto">
                      <div className="relative w-24 h-20 rounded-lg overflow-hidden shrink-0 shadow-sm">
                        <Image
                          src="https://images.unsplash.com/photo-1514222134070-058f5ea8732e?auto=format&fit=crop&q=80&w=300"
                          alt="Departure"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <button className="text-gray-400 hover:text-gray-600">
                        <MapPin className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right 1 Column (Sidebars & Widgets) */}
        <div className="space-y-6">
          {/* Amritsar on Map Card */}
          <div className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-sm">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-bold text-gray-900 text-sm">Amritsar on Map</h3>
              <Link href="#" className="text-xs font-semibold text-blue-600 hover:underline">
                View Full Map
              </Link>
            </div>
            <div className="relative w-full h-48 rounded-xl overflow-hidden border border-gray-200 bg-emerald-50">
              <Image
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=600"
                alt="Map View"
                fill
                className="object-cover opacity-70"
              />
              <div className="absolute inset-0 bg-blue-900/10 flex items-center justify-center">
                <div className="absolute top-12 left-1/3 bg-white px-2 py-1 rounded shadow text-[10px] font-bold text-red-600 flex items-center gap-1 border border-gray-200">
                  📍 Golden Temple
                </div>
                <div className="absolute top-6 right-10 bg-white px-2 py-1 rounded shadow text-[10px] font-bold text-red-600 flex items-center gap-1 border border-gray-200">
                  📍 Wagah Border
                </div>
              </div>
            </div>
          </div>

          {/* Best Time to Visit Card */}
          <div className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <span>☀️</span>
              <h3 className="font-bold text-gray-900 text-sm">Best Time to Visit</h3>
            </div>
            <div className="flex items-center justify-between gap-3 bg-gray-50 p-3 rounded-xl border border-gray-100">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-gray-900">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span> October to March
                </div>
                <p className="text-[11px] text-gray-500 mt-1">
                  Pleasant weather, ideal for sightseeing.
                </p>
              </div>
              <div className="relative w-16 h-12 rounded-lg overflow-hidden shrink-0">
                <Image
                  src="https://images.unsplash.com/photo-1514222134070-058f5ea8732e?auto=format&fit=crop&q=80&w=150"
                  alt="Weather"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Where to Stay Card */}
          <div className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-sm">
            <div className="flex justify-between items-center mb-3">
              <div className="flex items-center gap-2">
                <Hotel className="w-4 h-4 text-blue-600" />
                <h3 className="font-bold text-gray-900 text-sm">Where to Stay</h3>
              </div>
              <Link href="#" className="text-xs font-semibold text-blue-600 hover:underline">
                View All
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {/* Hotel 1 */}
              <div className="bg-gray-50 rounded-xl p-2 border border-gray-100 flex flex-col justify-between">
                <div>
                  <div className="relative w-full h-20 rounded-lg overflow-hidden mb-2">
                    <Image
                      src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=200"
                      alt="Hotel"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <h4 className="text-[11px] font-bold text-gray-900 line-clamp-1">
                    The Fern Residency Amritsar
                  </h4>
                </div>
                <div className="mt-2 pt-2 border-t border-gray-200/60">
                  <p className="text-[10px] font-semibold text-gray-700">
                    ₹ 4,500
                    <span className="text-[9px] font-normal text-gray-400">/night</span>
                  </p>
                  <p className="text-[10px] text-amber-500 font-bold mt-0.5 flex items-center gap-0.5">
                    <Star className="w-3 h-3 fill-amber-500" /> 4.6
                  </p>
                </div>
              </div>

              {/* Hotel 2 */}
              <div className="bg-gray-50 rounded-xl p-2 border border-gray-100 flex flex-col justify-between">
                <div>
                  <div className="relative w-full h-20 rounded-lg overflow-hidden mb-2">
                    <Image
                      src="https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=200"
                      alt="Hotel"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <h4 className="text-[11px] font-bold text-gray-900 line-clamp-1">
                    Ramada by Wyndham
                  </h4>
                </div>
                <div className="mt-2 pt-2 border-t border-gray-200/60">
                  <p className="text-[10px] font-semibold text-gray-700">
                    ₹ 5,800
                    <span className="text-[9px] font-normal text-gray-400">/night</span>
                  </p>
                  <p className="text-[10px] text-amber-500 font-bold mt-0.5 flex items-center gap-0.5">
                    <Star className="w-3 h-3 fill-amber-500" /> 4.4
                  </p>
                </div>
              </div>

              {/* Hotel 3 */}
              <div className="bg-gray-50 rounded-xl p-2 border border-gray-100 flex flex-col justify-between">
                <div>
                  <div className="relative w-full h-20 rounded-lg overflow-hidden mb-2">
                    <Image
                      src="https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=200"
                      alt="Hotel"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <h4 className="text-[11px] font-bold text-gray-900 line-clamp-1">
                    Zostel Amritsar (Hostel)
                  </h4>
                </div>
                <div className="mt-2 pt-2 border-t border-gray-200/60">
                  <p className="text-[10px] font-semibold text-gray-700">
                    ₹ 899
                    <span className="text-[9px] font-normal text-gray-400">/night</span>
                  </p>
                  <p className="text-[10px] text-amber-500 font-bold mt-0.5 flex items-center gap-0.5">
                    <Star className="w-3 h-3 fill-amber-500" /> 4.3
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Must Try Food Card */}
          <div className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-sm">
            <div className="flex justify-between items-center mb-3">
              <div className="flex items-center gap-2">
                <Utensils className="w-4 h-4 text-amber-600" />
                <h3 className="font-bold text-gray-900 text-sm">Must Try Food</h3>
              </div>
              <Link href="#" className="text-xs font-semibold text-blue-600 hover:underline">
                View All
              </Link>
            </div>

            <div className="grid grid-cols-4 gap-2">
              <div className="text-center">
                <div className="relative w-full h-16 rounded-xl overflow-hidden mb-1 shadow-xs">
                  <Image
                    src="https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=150"
                    alt="Kulcha"
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="text-[10px] font-semibold text-gray-800 line-clamp-1">
                  Amritsari Kulcha
                </p>
              </div>
              <div className="text-center">
                <div className="relative w-full h-16 rounded-xl overflow-hidden mb-1 shadow-xs">
                  <Image
                    src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=150"
                    alt="Lassi"
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="text-[10px] font-semibold text-gray-800 line-clamp-1">
                  Lassi
                </p>
              </div>
              <div className="text-center">
                <div className="relative w-full h-16 rounded-xl overflow-hidden mb-1 shadow-xs">
                  <Image
                    src="https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=150"
                    alt="Chole Bhature"
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="text-[10px] font-semibold text-gray-800 line-clamp-1">
                  Chole Bhature
                </p>
              </div>
              <div className="text-center">
                <div className="relative w-full h-16 rounded-xl overflow-hidden mb-1 shadow-xs">
                  <Image
                    src="https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=150"
                    alt="Sarson da Saag"
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="text-[10px] font-semibold text-gray-800 line-clamp-1">
                  Makki di Roti & Saag
                </p>
              </div>
            </div>
          </div>

          {/* Travel Tips Card */}
          <div className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <Lightbulb className="w-4 h-4 text-blue-500" />
              <h3 className="font-bold text-gray-900 text-sm">Travel Tips</h3>
            </div>

            <ul className="space-y-2.5 text-xs text-gray-600">
              <li className="flex items-start gap-2">
                <Check className="w-3.5 h-3.5 text-green-600 font-bold mt-0.5 shrink-0" />
                <span>Dress modestly, especially while visiting Golden Temple.</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-3.5 h-3.5 text-green-600 font-bold mt-0.5 shrink-0" />
                <span>Keep 3-4 hours for Golden Temple including langar.</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-3.5 h-3.5 text-green-600 font-bold mt-0.5 shrink-0" />
                <span>Carry a valid ID proof.</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-3.5 h-3.5 text-green-600 font-bold mt-0.5 shrink-0" />
                <span>Pre-book hotels during peak season (Nov - Feb).</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-3.5 h-3.5 text-green-600 font-bold mt-0.5 shrink-0" />
                <span>Try local transport like e-rickshaw for short distances.</span>
              </li>
            </ul>
          </div>

          {/* Bottom CTA Banner Card */}
          <div
            className="relative rounded-2xl overflow-hidden p-6 text-white bg-cover bg-center shadow-md"
            style={{
              backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0.85)), url('https://images.unsplash.com/photo-1514222134070-058f5ea8732e?auto=format&fit=crop&q=80&w=500')`,
            }}
          >
            <h3 className="font-bold text-base leading-snug">
              Plan Your Amritsar Trip with{' '}
              <span className="text-amber-300">TravelPeacely</span>
            </h3>
            <p className="text-xs text-gray-200 mt-2 leading-relaxed">
              Book stays, find experiences and create your own itinerary in just a few clicks.
            </p>
            <button className="mt-5 w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-xs shadow transition flex items-center justify-center gap-2">
              Start Planning Now <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Footer Note */}
      <div className="border-t border-gray-200 bg-white py-6 text-center text-xs text-gray-500">
        <p>
          “Amritsar is not just a destination, it&apos;s an emotion.”{' '}
          <Heart className="w-3 h-3 text-rose-500 fill-rose-500 inline mx-1" />
        </p>
      </div>
    </div>
  );
}