"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Search,
  MapPin,
  ChevronDown,
  Heart,
  Star,
  SlidersHorizontal,
  Wallet,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Utensils,
  Landmark,
  Building2,
  ShoppingBag,
  Calendar,
} from 'lucide-react';
import { useRouter } from 'next/navigation';

const destinationsData = [
  {
    id: 1,
    name: 'Amritsar',
    state: 'Punjab',
    badge: 'Popular',
    images: [
      'https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=600&q=80',
    ],
    rating: 4.8,
    reviews: '(2.5k+)',
    desc: 'Experience the spiritual vibes, rich culture and historic charm of Amritsar, home to the Golden Temple and the Wagah Border.',
    tags: [
      { name: 'Heritage', icon: Landmark },
      { name: 'Food', icon: Utensils },
      { name: 'Culture', icon: Building2 },
      { name: 'Shopping', icon: ShoppingBag },
    ],
    price: '6,000',
    duration: '3 Days / 2 Nights',
  },
  {
    id: 2,
    name: 'Dharamshala',
    state: 'Himachal Pradesh',
    badge: 'Trending',
    images: [
      'https://images.unsplash.com/photo-1605648916361-9bc12ad6a566?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1598091383028-de1c64be2946?auto=format&fit=crop&w=600&q=80',
    ],
    rating: 4.7,
    reviews: '(1.8k+)',
    desc: 'Nestled against the majestic Dhauladhar ranges, explore Tibetan monasteries, scenic cafes, and peaceful pine forests.',
    tags: [
      { name: 'Mountains', icon: Landmark },
      { name: 'Culture', icon: Building2 },
      { name: 'Food', icon: Utensils },
      { name: 'Shopping', icon: ShoppingBag },
    ],
    price: '7,500',
    duration: '4 Days / 3 Nights',
  },
  {
    id: 3,
    name: 'Shimla',
    state: 'Himachal Pradesh',
    badge: 'Popular',
    images: [
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1597734807024-c13f683457e5?auto=format&fit=crop&w=600&q=80',
    ],
    rating: 4.6,
    reviews: '(3.1k+)',
    desc: 'Discover colonial architecture, the famous Mall Road, scenic valley views, and the charm of the Queen of Hills.',
    tags: [
      { name: 'Heritage', icon: Landmark },
      { name: 'Shopping', icon: ShoppingBag },
      { name: 'Food', icon: Utensils },
      { name: 'Culture', icon: Building2 },
    ],
    price: '6,800',
    duration: '3 Days / 2 Nights',
  },
  {
    id: 4,
    name: 'Dalhousie',
    state: 'Himachal Pradesh',
    badge: 'Scenic',
    images: [
      'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1593181629936-12c65f70d8e6?auto=format&fit=crop&w=600&q=80',
    ],
    rating: 4.7,
    reviews: '(1.4k+)',
    desc: 'Immerse yourself in lush green valleys, colonial charm, pine-clad mountains, and peaceful pathways to Khajjiar.',
    tags: [
      { name: 'Mountains', icon: Landmark },
      { name: 'Nature', icon: Building2 },
      { name: 'Food', icon: Utensils },
      { name: 'Shopping', icon: ShoppingBag },
    ],
    price: '7,200',
    duration: '4 Days / 3 Nights',
  },
];

export default function TravelDashboard() {
  const router = useRouter();
  const [selectedState, setSelectedState] = useState('All States / UT');
  const [stateSearchInput, setStateSearchInput] = useState('');
  const [tripType, setTripType] = useState('All Types');
  const [transportType, setTransportType] = useState('All Transport');
  const [categoryFilter, setCategoryFilter] = useState('All Categories');
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState<Record<number, boolean>>({});
  const [currentImageIndex, setCurrentImageIndex] = useState<Record<number, number>>({});

  // Custom Dropdowns
  const [isStateOpen, setIsStateOpen] = useState(false);
  const [isDestOpen, setIsDestOpen] = useState(false);
  const [isTripOpen, setIsTripOpen] = useState(false);
  const [isTransportOpen, setIsTransportOpen] = useState(false);

  // Budget states
  const [minBudget, setMinBudget] = useState('');
  const [maxBudget, setMaxBudget] = useState('');

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const nextImage = (id: number, length: number, e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => ({
      ...prev,
      [id]: ((prev[id] || 0) + 1) % length,
    }));
  };

  const prevImage = (id: number, length: number, e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => ({
      ...prev,
      [id]: ((prev[id] || 0) - 1 + length) % length,
    }));
  };

  const statesList = [
    'All States / UT',
    'Andaman and Nicobar Islands',
    'Andhra Pradesh',
    'Arunachal Pradesh',
    'Assam',
    'Bihar',
    'Chandigarh',
    'Chhattisgarh',
    'Dadra and Nagar Haveli and Daman and Diu',
    'Delhi',
    'Goa',
    'Gujarat',
    'Haryana',
    'Himachal Pradesh',
    'Jammu and Kashmir',
    'Jharkhand',
    'Karnataka',
    'Kerala',
    'Ladakh',
    'Lakshadweep',
    'Madhya Pradesh',
    'Maharashtra',
    'Manipur',
    'Meghalaya',
    'Mizoram',
    'Nagaland',
    'Odisha',
    'Puducherry',
    'Punjab',
    'Rajasthan',
    'Sikkim',
    'Tamil Nadu',
    'Telangana',
    'Tripura',
    'Uttar Pradesh',
    'Uttarakhand',
    'West Bengal',
  ];

  const searchDestinationsList = [
    'Amritsar',
    'Dharamshala',
    'Shimla',
    'Dalhousie',
  ];

  const filteredStates = statesList.filter((st) =>
    st.toLowerCase().includes(stateSearchInput.toLowerCase())
  );
  const filteredSearchDestinations = searchDestinationsList.filter((d) =>
    d.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const topTripTypeList = [
    'All Types',
    'Solo',
    'Couple',
    'Family',
    'Honeymoon',
    'Group',
  ];

  const transportTypeList = [
    'All Transport',
    'Flight',
    'Train',
    'Bus',
    'Bike',
    'Car',
  ];

  const sidebarCategories = [
    'All Categories',
    'Mountains & Hills',
    'Beaches & Islands',
    'Heritage & Historical',
    'Spiritual & Religious',
    'Nature & Wildlife',
    'Cities & Urban',
    'Adventure & Trekking',
    'Romantic / Honeymoon',
    'Family-Friendly',
    'Nightlife & Entertainment',
  ];

  const filteredDestinations = destinationsData.filter((item) => {
    const matchesState =
      selectedState === 'All States / UT' ||
      item.state.toLowerCase() === selectedState.toLowerCase();
    const matchesSearch =
      !searchQuery ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.state.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesState && matchesSearch;
  });

  return (
    <div
      className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans antialiased selection:bg-[#0066FF] selection:text-white"
      onClick={() => {
        setIsStateOpen(false);
        setIsDestOpen(false);
        setIsTripOpen(false);
        setIsTransportOpen(false);
      }}
    >
      {/* Hero Section */}
      <div className="relative bg-slate-950 text-white overflow-hidden pb-20">
        <div className="absolute inset-0 z-0">
          <Image
            src="/kedarnath.png"
            alt="Kedarnath Background"
            fill
            priority
            className="object-cover object-[center_75%] opacity-90 scale-100 transform"
          />
          <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/20 to-transparent" />
        </div>

        <div className="relative z-10 w-full px-4 sm:px-8 lg:px-14 pt-12 pb-8 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-600/30 border border-blue-400/30 backdrop-blur-md mb-4 shadow-lg shadow-blue-950/20">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
            <span className="text-xs font-bold tracking-widest text-blue-200 uppercase">
              Explore India
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.15] text-white drop-shadow-sm">
            Discover Incredible{' '}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-indigo-200">
              Destinations
            </span>{' '}
            Across India
          </h1>

          <p className="mt-3.5 text-slate-200 text-sm sm:text-base max-w-2xl font-normal leading-relaxed drop-shadow">
            From snow-capped mountains to serene backwaters, explore the best places with verified routes, travel info and everything you need for the perfect trip.
          </p>
        </div>
      </div>

      {/* Floating Search Bar Container */}
      <div className="w-full px-4 sm:px-8 lg:px-14 -mt-10 relative z-30">
        <div className="bg-white rounded-2xl shadow-2xl shadow-slate-950/10 border border-slate-200/80 p-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 items-center">
          {/* Destination */}
          <div
            className="relative p-3 rounded-xl bg-white border border-slate-200 hover:border-[#0066FF] transition cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              setIsDestOpen(true);
              setIsStateOpen(false);
              setIsTripOpen(false);
              setIsTransportOpen(false);
            }}
          >
            <div className="text-[10px] font-bold text-[#0066FF] tracking-widest uppercase mb-1">
              Search Destination
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5 w-full">
                <MapPin className="text-[#0066FF] shrink-0" size={18} />
                <input
                  type="text"
                  placeholder="Where do you want to go?"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-slate-800 placeholder-slate-400 focus:outline-none"
                  autoComplete="off"
                />
              </div>
              <ChevronDown size={14} className="text-slate-400 shrink-0" />
            </div>

            {isDestOpen && (
              <div
                className="absolute top-full left-0 mt-2 w-full bg-white rounded-xl shadow-xl border border-slate-200 p-2 z-50 max-h-60 overflow-y-auto custom-scrollbar"
                onClick={(e) => e.stopPropagation()}
              >
                <div
                  onClick={() => {
                    setSearchQuery('');
                    setIsDestOpen(false);
                  }}
                  className="px-3 py-2 text-xs font-semibold rounded-lg hover:bg-blue-50 hover:text-[#0066FF] transition cursor-pointer text-slate-500 border-b border-slate-100"
                >
                  All Destinations
                </div>
                {filteredSearchDestinations.length > 0 ? (
                  filteredSearchDestinations.map((dest) => (
                    <div
                      key={dest}
                      onClick={() => {
                        setSearchQuery(dest);
                        setIsDestOpen(false);
                      }}
                      className={`px-3 py-2 text-xs font-semibold rounded-lg hover:bg-blue-50 hover:text-[#0066FF] transition cursor-pointer ${
                        searchQuery === dest
                          ? 'bg-blue-50 text-[#0066FF]'
                          : 'text-slate-700'
                      }`}
                    >
                      {dest}
                    </div>
                  ))
                ) : (
                  <div className="px-3 py-2 text-xs text-slate-400 text-center">
                    No destination found
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Select State / UT */}
          <div
            className="relative p-3 rounded-xl bg-white border border-slate-200 hover:border-slate-300 transition cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              setIsStateOpen(true);
              setIsDestOpen(false);
              setIsTripOpen(false);
              setIsTransportOpen(false);
            }}
          >
            <div className="text-[10px] font-bold text-slate-400 tracking-widest uppercase mb-1">
              Select State / UT
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5 w-full truncate">
                <span className="text-sm font-semibold text-slate-800 truncate">
                  {selectedState}
                </span>
              </div>
              <ChevronDown size={14} className="text-slate-400 shrink-0" />
            </div>

            {isStateOpen && (
              <div
                className="absolute top-full left-0 mt-2 w-full bg-white rounded-xl shadow-xl border border-slate-200 p-2 z-50"
                onClick={(e) => e.stopPropagation()}
              >
                <input
                  type="text"
                  placeholder="Type to search state..."
                  value={stateSearchInput}
                  onChange={(e) => setStateSearchInput(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-semibold text-slate-800 outline-none mb-2 focus:border-[#0066FF]"
                  autoFocus
                />
                <div className="max-h-52 overflow-y-auto space-y-1 custom-scrollbar">
                  {filteredStates.length > 0 ? (
                    filteredStates.map((st) => (
                      <div
                        key={st}
                        onClick={() => {
                          setSelectedState(st);
                          setIsStateOpen(false);
                          setStateSearchInput('');
                        }}
                        className={`px-3 py-2 text-xs font-semibold rounded-lg hover:bg-blue-50 hover:text-[#0066FF] transition cursor-pointer ${
                          selectedState === st
                            ? 'bg-blue-50 text-[#0066FF]'
                            : 'text-slate-700'
                        }`}
                      >
                        {st}
                      </div>
                    ))
                  ) : (
                    <div className="px-3 py-2 text-xs text-slate-400 text-center">
                      No state found
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Trip Type */}
          <div
            className="relative p-3 rounded-xl bg-white border border-slate-200 hover:border-slate-300 transition cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              setIsTripOpen(!isTripOpen);
              setIsStateOpen(false);
              setIsDestOpen(false);
              setIsTransportOpen(false);
            }}
          >
            <div className="text-[10px] font-bold text-slate-400 tracking-widest uppercase mb-1">
              Trip Type
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5 w-full truncate">
                <span className="text-sm font-semibold text-slate-800 truncate">
                  {tripType}
                </span>
              </div>
              <ChevronDown size={14} className="text-slate-400 shrink-0" />
            </div>

            {isTripOpen && (
              <div className="absolute top-full left-0 mt-2 w-full bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50 max-h-60 overflow-y-auto">
                {topTripTypeList.map((type) => (
                  <div
                    key={type}
                    onClick={() => {
                      setTripType(type);
                      setIsTripOpen(false);
                    }}
                    className={`px-4 py-2 text-xs font-semibold hover:bg-blue-50 hover:text-[#0066FF] transition ${
                      tripType === type
                        ? 'bg-blue-50 text-[#0066FF]'
                        : 'text-slate-700'
                    }`}
                  >
                    {type}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Transport Type */}
          <div
            className="relative p-3 rounded-xl bg-white border border-slate-200 hover:border-slate-300 transition cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              setIsTransportOpen(!isTransportOpen);
              setIsStateOpen(false);
              setIsDestOpen(false);
              setIsTripOpen(false);
            }}
          >
            <div className="text-[10px] font-bold text-slate-400 tracking-widest uppercase mb-1">
              Transport Type
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5 w-full truncate">
                <span className="text-sm font-semibold text-slate-800 truncate">
                  {transportType}
                </span>
              </div>
              <ChevronDown size={14} className="text-slate-400 shrink-0" />
            </div>

            {isTransportOpen && (
              <div className="absolute top-full left-0 mt-2 w-full bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50 max-h-60 overflow-y-auto">
                {transportTypeList.map((transport) => (
                  <div
                    key={transport}
                    onClick={() => {
                      setTransportType(transport);
                      setIsTransportOpen(false);
                    }}
                    className={`px-4 py-2 text-xs font-semibold hover:bg-blue-50 hover:text-[#0066FF] transition ${
                      transportType === transport
                        ? 'bg-blue-50 text-[#0066FF]'
                        : 'text-slate-700'
                    }`}
                  >
                    {transport}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Budget Range */}
          <div className="group relative flex flex-col justify-center rounded-2xl px-4 py-2.5 bg-white border border-slate-200 hover:border-slate-300 transition">
            <span className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#0284C7] uppercase">
              <Wallet size={12} className="text-[#0284C7]" />
              Budget Range
            </span>
            <div className="mt-0.5 flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0F172A]">
              <input
                type="number"
                value={minBudget}
                onChange={(e) => setMinBudget(e.target.value)}
                placeholder="MIN"
                min="5000"
                step="2500"
                className="w-full bg-transparent outline-none placeholder:font-normal placeholder:text-[#0F172A]/40"
              />
              <span className="text-slate-300">-</span>
              <input
                type="number"
                value={maxBudget}
                onChange={(e) => setMaxBudget(e.target.value)}
                placeholder="MAX"
                min="5000"
                step="2500"
                className="w-full bg-transparent outline-none placeholder:font-normal placeholder:text-[#0F172A]/40"
              />
            </div>
          </div>

          {/* Search Button */}
          <button className="bg-[#0066FF] hover:bg-blue-700 text-white font-bold text-sm py-4 px-6 rounded-xl shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 transition transform active:scale-95 h-full">
            <Search size={18} /> Search
          </button>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="w-full px-4 sm:px-8 lg:px-14 py-10 pb-16 grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Sidebar Filters */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2 font-bold text-slate-900 border-b border-slate-100 pb-3">
              <SlidersHorizontal size={18} className="text-[#0066FF]" /> Filter Destinations
            </div>

            <div className="mt-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                Categories
              </h4>
              <div className="space-y-2 max-h-105 overflow-y-auto pr-2 custom-scrollbar">
                {sidebarCategories.map((cat) => (
                  <label
                    key={cat}
                    className="flex items-center gap-3 text-sm text-slate-700 cursor-pointer hover:text-[#0066FF] transition"
                  >
                    <input
                      type="radio"
                      name="categoryFilter"
                      checked={categoryFilter === cat}
                      onChange={() => setCategoryFilter(cat)}
                      className="accent-[#0066FF] w-4 h-4 shrink-0"
                    />
                    <span className={categoryFilter === cat ? 'font-bold text-[#0066FF]' : ''}>
                      {cat}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Cards Section */}
        <div className="lg:col-span-3">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-extrabold text-slate-900">
              Top Destinations In India
            </h2>
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <span>Sort by:</span>
              <select className="bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-sm font-semibold text-slate-800 focus:outline-none cursor-pointer shadow-sm">
                <option>Popular</option>
                <option>Rating</option>
                <option>Newest</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {filteredDestinations.map((item) => {
              const imgIdx = currentImageIndex[item.id] || 0;
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl transition duration-300 overflow-hidden flex flex-col md:flex-row items-center group"
                >
                  {/* Left Image Container with 16:9 aspect ratio and vertical center alignment */}
                  <div className="relative md:w-[320px] aspect-video md:aspect-auto md:h-55 shrink-0 bg-slate-100 overflow-hidden m-3 md:m-4 rounded-xl">
                    <Image
                      src={item.images[imgIdx]}
                      alt={item.name}
                      fill
                      unoptimized
                      className="object-cover group-hover:scale-105 transition duration-500"
                    />

                    {/* Badge */}
                    <span className="absolute top-3 left-3 text-xs font-bold px-3 py-1.5 rounded-full text-white shadow-md bg-emerald-600 flex items-center gap-1">
                      <Star size={12} className="fill-white" /> {item.badge}
                    </span>

                    {/* Heart Button */}
                    <button
                      onClick={() => toggleFavorite(item.id)}
                      className="absolute top-3 right-3 p-2 rounded-full bg-white hover:bg-slate-100 text-slate-700 transition shadow-md"
                    >
                      <Heart
                        size={16}
                        className={
                          favorites[item.id]
                            ? 'fill-red-500 text-red-500'
                            : 'text-slate-600'
                        }
                      />
                    </button>

                    {/* Image Carousel Controls */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                      <button
                        onClick={(e) => prevImage(item.id, item.images.length, e)}
                        className="p-1.5 rounded-full bg-black/50 hover:bg-black/70 text-white backdrop-blur-md transition shadow-md"
                      >
                        <ChevronLeft size={16} />
                      </button>
                      <span className="text-xs font-bold text-white bg-black/50 px-2.5 py-1 rounded-full backdrop-blur-md">
                        {imgIdx + 1} / {item.images.length}
                      </span>
                      <button
                        onClick={(e) => nextImage(item.id, item.images.length, e)}
                        className="p-1.5 rounded-full bg-black/50 hover:bg-black/70 text-white backdrop-blur-md transition shadow-md"
                      >
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>

                  {/* Right Content Section */}
                  <div className="p-6 w-full flex flex-col grow justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
                            <MapPin className="text-[#0066FF]" size={20} /> {item.name}
                          </h3>
                          <p className="text-xs font-semibold text-slate-500 mt-0.5 flex items-center gap-1">
                            <MapPin size={12} /> {item.state}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-200/60 px-2.5 py-1 rounded-lg">
                          <Star size={14} className="fill-amber-400 text-amber-400" />
                          <span className="text-xs font-bold text-slate-900">
                            {item.rating}
                          </span>
                          <span className="text-xs text-slate-500">{item.reviews}</span>
                        </div>
                      </div>

                      <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                        {item.desc}
                      </p>

                      <div className="flex flex-wrap items-center gap-4 mt-5 pt-4 border-t border-slate-100">
                        {item.tags.map((tag) => {
                          const IconComponent = tag.icon;
                          return (
                            <div
                              key={tag.name}
                              className="flex items-center gap-1.5 text-xs font-medium text-slate-600"
                            >
                              <IconComponent size={14} className="text-slate-400" />
                              <span>{tag.name}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-6">
                        <div>
                          <span className="text-[11px] uppercase font-bold text-slate-400 block tracking-wider">
                            From
                          </span>
                          <span className="text-xl font-extrabold text-[#0066FF]">
                            ₹{item.price}
                          </span>
                        </div>
                        <div className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-slate-700 bg-slate-100 px-3 py-2 rounded-xl">
                          <Calendar size={14} className="text-slate-500" />
                          <span>{item.duration}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => router.push(`/itinerary/${item.name.toLowerCase()}`)}
                        className="bg-[#0B132B] hover:bg-[#0066FF] text-white text-xs font-bold py-3 px-5 rounded-xl transition flex items-center gap-2 shadow-sm active:scale-95 cursor-pointer"
                      >
                        View Full Itinerary <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}