"use client";

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Calendar as CalendarIcon,
  MapPin,
  Search,
  Globe,
  ShieldCheck,
  Headphones,
  Leaf,
  Compass,
  Utensils,
  Building2,
  Award,
  ArrowRight,
  Heart,
  Clock,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  RotateCcw,
} from 'lucide-react';

export default function Home() {
  const [selectedState, setSelectedState] = useState('');
  const [stateSearch, setStateSearch] = useState('');
  const [isStateOpen, setIsStateOpen] = useState(false);
  const stateDropdownRef = useRef<HTMLDivElement>(null);

  const [selectedFestival, setSelectedFestival] = useState('');
  const [festivalSearch, setFestivalSearch] = useState('');
  const [isFestivalOpen, setIsFestivalOpen] = useState(false);
  const festivalDropdownRef = useRef<HTMLDivElement>(null);

  const [selectedMonth, setSelectedMonth] = useState('');
  const [isMonthOpen, setIsMonthOpen] = useState(false);
  const monthDropdownRef = useRef<HTMLDivElement>(null);

  const [selectedYear, setSelectedYear] = useState('');
  const [isYearOpen, setIsYearOpen] = useState(false);
  const yearDropdownRef = useRef<HTMLDivElement>(null);

  const [selectedType, setSelectedType] = useState('');
  const [isTypeOpen, setIsTypeOpen] = useState(false);
  const typeDropdownRef = useRef<HTMLDivElement>(null);

  const [activeTab, setActiveTab] = useState('Culture Festivals');

  const [currentDate, setCurrentDate] = useState(new Date());
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsMounted(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const today = new Date();
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const isCurrentMonthToday =
    isMounted &&
    currentDate.getMonth() === today.getMonth() &&
    currentDate.getFullYear() === today.getFullYear();
  const currentDayNum = isCurrentMonthToday ? today.getDate() : null;

  const [clickedDate, setClickedDate] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'days' | 'months' | 'years'>('days');

  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollSlider = (direction: 'left' | 'right') => {
    if (sliderRef.current) {
      const scrollAmount = 320;
      sliderRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (stateDropdownRef.current && !stateDropdownRef.current.contains(event.target as Node)) {
        setIsStateOpen(false);
      }
      if (festivalDropdownRef.current && !festivalDropdownRef.current.contains(event.target as Node)) {
        setIsFestivalOpen(false);
      }
      if (monthDropdownRef.current && !monthDropdownRef.current.contains(event.target as Node)) {
        setIsMonthOpen(false);
      }
      if (yearDropdownRef.current && !yearDropdownRef.current.contains(event.target as Node)) {
        setIsYearOpen(false);
      }
      if (typeDropdownRef.current && !typeDropdownRef.current.contains(event.target as Node)) {
        setIsTypeOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const indiaStatesAndUTs = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
    "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
    "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
    "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
    "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
    "Uttar Pradesh", "Uttarakhand", "West Bengal",
    "Andaman and Nicobar Islands", "Chandigarh",
    "Dadra and Nagar Haveli and Daman and Diu",
    "Delhi (National Capital Territory)", "Jammu and Kashmir",
    "Ladakh", "Lakshadweep", "Puducherry",
  ];

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  const yearList = ["2026", "2027"];
  const typeList = ["Cultural", "Religious", "Traditional", "Spiritual"];

  const cultureFestivals = [
    {
      name: "Holi Festival Celebration",
      badge: "Most Popular",
      location: "Mathura, Uttar Pradesh",
      date: "Mar 04, 2026",
      desc: "Experience the vibrant festival of colors with grand temple celebrations and folk music.",
      duration: "3 Days",
      price: "12,499",
      monthIndex: 2,
      day: 4,
      type: "Cultural",
      img: "https://images.unsplash.com/photo-1582356897415-4c3d25ddb5c9?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "Royal Lathmar Holi",
      badge: "Traditional",
      location: "Barsana, Uttar Pradesh",
      date: "Mar 04, 2026",
      desc: "Witness the unique traditional Lathmar Holi celebration in historic courtyards.",
      duration: "2 Days",
      price: "10,999",
      monthIndex: 2,
      day: 4,
      type: "Traditional",
      img: "https://images.unsplash.com/photo-1604147706283-d7119b5b822c?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "Shantiniketan Basant Utsav",
      badge: "Cultural",
      location: "Birbhum, West Bengal",
      date: "Mar 04, 2026",
      desc: "Celebrate spring festival with Rabindra Sangeet, dances, and vibrant yellow attire.",
      duration: "3 Days",
      price: "11,500",
      monthIndex: 2,
      day: 4,
      type: "Cultural",
      img: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "Puri Rath Yatra Journey",
      badge: "Spiritual",
      location: "Puri, Odisha",
      date: "Jul 16, 2026",
      desc: "Witness the grand chariot procession and spiritual fervor of Lord Jagannath.",
      duration: "4 Days",
      price: "14,999",
      monthIndex: 6,
      day: 16,
      type: "Spiritual",
      img: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "Mahesh Rath Yatra Experience",
      badge: "Traditional",
      location: "Serampore, West Bengal",
      date: "Jul 16, 2026",
      desc: "Participate in the second oldest chariot festival of India with local fairs.",
      duration: "3 Days",
      price: "9,999",
      monthIndex: 6,
      day: 16,
      type: "Traditional",
      img: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "Vibrant Garba Nights",
      badge: "Cultural",
      location: "Ahmedabad, Gujarat",
      date: "Oct 11, 2026",
      desc: "Dance through traditional Garba nights with ethnic attire and energetic folk beats.",
      duration: "4 Days",
      price: "13,500",
      monthIndex: 9,
      day: 11,
      type: "Cultural",
      img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "Mysore Dasara Festivity",
      badge: "Cultural",
      location: "Mysore, Karnataka",
      date: "Oct 11, 2026",
      desc: "Experience the royal palace illumination, jumbo Savari, and cultural exhibitions.",
      duration: "5 Days",
      price: "17,999",
      monthIndex: 9,
      day: 11,
      type: "Cultural",
      img: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "Kullu Dussehra Valley Tour",
      badge: "Traditional",
      location: "Kullu Valley, Himachal Pradesh",
      date: "Oct 20, 2026",
      desc: "Join week-long festivities in the mountains celebrating the triumph of good over evil.",
      duration: "5 Days",
      price: "16,499",
      monthIndex: 9,
      day: 20,
      type: "Traditional",
      img: "https://images.unsplash.com/photo-1599814414006-2917f8a37996?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "Varanasi Grand Ramlila",
      badge: "Spiritual",
      location: "Varanasi, Uttar Pradesh",
      date: "Oct 20, 2026",
      desc: "Witness centuries-old traditional Ramlila performances along the sacred Ganges ghats.",
      duration: "4 Days",
      price: "12,999",
      monthIndex: 9,
      day: 20,
      type: "Spiritual",
      img: "https://images.unsplash.com/photo-1561647784-2f9c43b07a0b?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "Traditional Moonlit Celebration",
      badge: "Cultural",
      location: "Jaipur, Rajasthan",
      date: "Oct 29, 2026",
      desc: "Experience festive markets, mehendi sessions, and palace views under desert moonlight.",
      duration: "3 Days",
      price: "14,500",
      monthIndex: 9,
      day: 29,
      type: "Cultural",
      img: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "Delhi Heritage Bazaar Tour",
      badge: "Cultural",
      location: "Old Delhi, Delhi",
      date: "Oct 29, 2026",
      desc: "Explore lively festive shopping streets decorated with lights, bangles, and sweets.",
      duration: "2 Days",
      price: "8,999",
      monthIndex: 9,
      day: 29,
      type: "Cultural",
      img: "https://images.unsplash.com/photo-1582356897415-4c3d25ddb5c9?auto=format&fit=crop&q=80&w=600",
    },
  ];

  const weddingPackages = [
    {
      name: "Udaipur Royal Palace Wedding",
      badge: "Traditional",
      location: "Udaipur, Rajasthan",
      date: "Dec 12, 2026",
      desc: "Experience a majestic palace wedding setup with royal heritage vibes and grand banquets.",
      duration: "4 Days",
      price: "1,49,999",
      type: "Traditional",
      img: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "Goa Sunset Beach Wedding",
      badge: "Traditional",
      location: "Palolem, Goa",
      date: "Jan 10, 2027",
      desc: "A picturesque sunset beach wedding complete with vibrant decor and seaside celebrations.",
      duration: "3 Days",
      price: "1,19,999",
      type: "Traditional",
      img: "https://images.unsplash.com/photo-1545232979-fbf802c282ce?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "Kerala Backwater Houseboat Wedding",
      badge: "Traditional",
      location: "Alleppey, Kerala",
      date: "Feb 05, 2027",
      desc: "An enchanting traditional ceremony hosted on a luxury houseboat amid tranquil backwaters.",
      duration: "4 Days",
      price: "99,999",
      type: "Traditional",
      img: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "Jaipur Heritage Fort Wedding",
      badge: "Cultural",
      location: "Jaipur, Rajasthan",
      date: "Mar 20, 2027",
      desc: "Celebrate your special day inside historic fort settings with cultural folk performances.",
      duration: "4 Days",
      price: "1,34,999",
      type: "Cultural",
      img: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "Jaisalmer Desert Dunes Wedding",
      badge: "Traditional",
      location: "Jaisalmer, Rajasthan",
      date: "Apr 10, 2027",
      desc: "Host a magical dunes wedding under starry nights with traditional folk music and campfires.",
      duration: "4 Days",
      price: "1,59,999",
      type: "Traditional",
      img: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "Agra Taj View Lawn Wedding",
      badge: "Cultural",
      location: "Agra, Uttar Pradesh",
      date: "May 15, 2027",
      desc: "Celebrate your eternal love with breathtaking panoramic views of the monument of love.",
      duration: "3 Days",
      price: "1,69,999",
      type: "Cultural",
      img: "https://images.unsplash.com/photo-1561647784-2f9c43b07a0b?auto=format&fit=crop&q=80&w=600",
    },
  ];

  const indianFestivals2026: Record<
    string,
    Array<{ day: number; name: string; icon: string | React.ReactNode }>
  > = {
    "0": [
      { day: 14, name: "Makar Sankranti", icon: "🪁" },
      { day: 23, name: "Vasant Panchami", icon: "💐" },
      { day: 26, name: "Republic Day", icon: "🇮🇳" },
    ],
    "1": [{ day: 15, name: "Maha Shivaratri", icon: "🔱" }],
    "2": [
      { day: 4, name: "Holi", icon: "🎨" },
      { day: 19, name: "Gudi Padwa", icon: "🌿" },
      { day: 26, name: "Rama Navami", icon: "🏹" },
    ],
    "3": [
      { day: 2, name: "Hanuman Jayanti", icon: "🚩" },
      { day: 14, name: "Vaisakhi", icon: "🌾" },
    ],
    "4": [
      { day: 1, name: "Buddha Purnima", icon: "🪷" },
      { day: 19, name: "Akshaya Tritiya", icon: "🪙" },
    ],
    "5": [{ day: 25, name: "Nirjala Ekadashi", icon: "📿" }],
    "6": [
      { day: 16, name: "Puri Rath Yatra", icon: "🎪" },
      { day: 29, name: "Guru Purnima", icon: "📚" },
    ],
    "7": [
      { day: 15, name: "Independence Day", icon: "🇮🇳" },
      { day: 26, name: "Onam", icon: "⛵" },
      { day: 28, name: "Raksha Bandhan", icon: "🧶" },
    ],
    "8": [
      { day: 4, name: "Janmashtami", icon: "🪈" },
      { day: 14, name: "Ganesh Chaturthi", icon: "🐘" },
    ],
    "9": [
      { day: 11, name: "Navaratri Begins", icon: "🌺" },
      { day: 20, name: "Dussehra", icon: "🏹" },
      { day: 29, name: "Karwa Chauth", icon: "🌕" },
    ],
    "10": [
      { day: 6, name: "Dhanteras", icon: "🪙" },
      { day: 8, name: "Diwali", icon: "🪔" },
      {
        day: 11,
        name: "Bhai Dooj",
        icon: <span className="text-[10px] font-bold leading-tight">Tilak</span>,
      },
      { day: 15, name: "Chhath Puja", icon: "🌅" },
      { day: 24, name: "Kartik Purnima", icon: "✨" },
    ],
    "11": [{ day: 20, name: "Geeta Jayanti", icon: "📖" }],
  };

  const currentMonthKey = `${month}`;
  const currentMonthFestivals = indianFestivals2026[currentMonthKey] || [];

  const allFestivalsSet = new Set<string>();
  Object.values(indianFestivals2026).forEach((monthFests) => {
    monthFests.forEach((f) => allFestivalsSet.add(f.name));
  });
  const festivalList = Array.from(allFestivalsSet);

  const filteredStates = indiaStatesAndUTs.filter((loc) =>
    loc.toLowerCase().includes(stateSearch.toLowerCase())
  );

  const filteredFestivals = festivalList.filter((fest) =>
    fest.toLowerCase().includes(festivalSearch.toLowerCase())
  );

  const [appliedFilters, setAppliedFilters] = useState({
    state: '',
    festival: '',
    month: '',
    year: '',
    type: '',
  });

  const handleSearchClick = () => {
    setAppliedFilters({
      state: selectedState,
      festival: selectedFestival,
      month: selectedMonth,
      year: selectedYear,
      type: selectedType,
    });
    setClickedDate(null);
  };

  const handleClearFilters = () => {
    setSelectedState('');
    setStateSearch('');
    setSelectedFestival('');
    setFestivalSearch('');
    setSelectedMonth('');
    setSelectedYear('');
    setSelectedType('');
    setAppliedFilters({ state: '', festival: '', month: '', year: '', type: '' });
    setClickedDate(null);
  };

  const baseCards = activeTab === 'Weeding' ? weddingPackages : cultureFestivals;

  const currentCards = baseCards.filter((card) => {
    if (clickedDate !== null && activeTab === 'Culture Festivals') {
      const isMatchDate =
        'monthIndex' in card &&
        'day' in card &&
        card.monthIndex === month &&
        card.day === clickedDate;
      if (!isMatchDate) return false;
    }

    const { state, festival, month: searchMonth, year: searchYear, type } = appliedFilters;

    if (state && !card.location.toLowerCase().includes(state.toLowerCase())) {
      return false;
    }
    if (festival) {
      const matchName = card.name.toLowerCase().includes(festival.toLowerCase());
      const matchLoc = card.location.toLowerCase().includes(festival.toLowerCase());
      const matchBadge = card.badge.toLowerCase().includes(festival.toLowerCase());
      if (!matchName && !matchLoc && !matchBadge) return false;
    }
    if (searchMonth && !card.date.toLowerCase().includes(searchMonth.toLowerCase())) {
      return false;
    }
    if (searchYear && !card.date.includes(searchYear)) {
      return false;
    }
    if (type && card.type && card.type.toLowerCase() !== type.toLowerCase()) {
      return false;
    }

    return true;
  });

  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
    setClickedDate(null);
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
    setClickedDate(null);
  };

  const calendarDays = [];
  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    calendarDays.push({ day: daysInPrevMonth - i, isCurrentMonth: false });
  }
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push({ day: i, isCurrentMonth: true });
  }

  const totalSlots = 42;
  const nextMonthDaysCount = totalSlots - calendarDays.length;
  if (nextMonthDaysCount > 0) {
    for (let i = 1; i <= nextMonthDaysCount; i++) {
      calendarDays.push({ day: i, isCurrentMonth: false });
    }
  }

  const getFestivalForDay = (dayNum: number, isCurr: boolean) => {
    if (!isCurr) return null;
    const found = currentMonthFestivals.find((f) => f.day === dayNum);
    return found ? found : null;
  };

  if (!isMounted) return null;

  return (
    <div className="min-h-screen bg-[#050814] text-white font-sans overflow-x-hidden">
      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
          height: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #070b19;
          border-radius: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #1e3a8a;
          border-radius: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #2563eb;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      <div className="relative w-full">
        <div className="absolute inset-0 z-0 h-162.5">
          <Image
            src="/festival.png"
            alt="Festival Background"
            fill
            className="object-cover object-center opacity-75"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-r from-[#050814]/95 via-[#050814]/40 to-transparent" />
          <div className="absolute inset-0 bg-linear-to-b from-transparent via-[#050814]/50 to-[#050814]" />
        </div>

        <div className="relative z-10 px-3 sm:px-4 lg:px-6 pt-8 pb-12 max-w-360 mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/80 border border-blue-700/40 text-blue-400 text-xs font-semibold backdrop-blur-md">
            <Compass className="w-3.5 h-3.5" />
            <span>Discover India&apos;s Vibrant Festivals</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Experience India&apos;s <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-indigo-400">
              Festivals & Culture
            </span>
          </h1>

          <p className="text-gray-300 text-xs sm:text-sm max-w-xl leading-relaxed">
            From vibrant celebrations to timeless traditions — explore India&apos;s festivals, culture and cities with specially curated travel packages.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <div className="flex items-center gap-2 text-xs font-medium text-gray-200">
              <div className="w-7 h-7 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                <Compass className="w-3.5 h-3.5" />
              </div>
              <div>
                <p className="font-bold text-[11px]">Festival Tours</p>
                <p className="text-[9px] text-gray-400">Live the culture</p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-gray-200">
              <div className="w-7 h-7 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                <Building2 className="w-3.5 h-3.5" />
              </div>
              <div>
                <p className="font-bold text-[11px]">City Experiences</p>
                <p className="text-[9px] text-gray-400">Explore iconic cities</p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-gray-200">
              <div className="w-7 h-7 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                <Utensils className="w-3.5 h-3.5" />
              </div>
              <div>
                <p className="font-bold text-[11px]">Local Food</p>
                <p className="text-[9px] text-gray-400">Taste traditions</p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-gray-200">
              <div className="w-7 h-7 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                <Award className="w-3.5 h-3.5" />
              </div>
              <div>
                <p className="font-bold text-[11px]">Cultural Packages</p>
                <p className="text-[9px] text-gray-400">Curated for you</p>
              </div>
            </div>
          </div>

          {/* ================= MAIN LAYOUT: Search Box & Cards on Left, Calendar on Right ================= */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start pt-2">
            {/* Left Side (col-span-8): Search Box + Cards directly below it */}
            <div className="xl:col-span-8 space-y-6">
              {/* Single Line Format Search Bar with Compact Spacing */}
              <div className="bg-[#090e1f]/95 border border-blue-900/60 backdrop-blur-xl p-4 rounded-3xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 shadow-2xl relative z-30">
                {/* 1. State Dropdown */}
                <div className="relative z-40" ref={stateDropdownRef}>
                  <label className="block text-[10px] text-blue-400 font-semibold mb-1">
                    Select State
                  </label>
                  <div
                    onClick={() => setIsStateOpen(!isStateOpen)}
                    className="w-full bg-[#0d152c] border border-blue-800/60 rounded-xl pl-8 pr-3 py-2 text-xs text-white flex items-center justify-between cursor-pointer hover:border-blue-500 transition shadow-inner"
                  >
                    <MapPin className="absolute left-2.5 w-3.5 h-3.5 text-blue-400 pointer-events-none" />
                    <input
                      type="text"
                      placeholder="Choose state / UT"
                      value={isStateOpen ? stateSearch : selectedState || ""}
                      onChange={(e) => {
                        setStateSearch(e.target.value);
                        if (!isStateOpen) setIsStateOpen(true);
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsStateOpen(true);
                      }}
                      className="w-full bg-transparent outline-none text-white text-xs placeholder-gray-400 cursor-text pr-1"
                    />
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-blue-400 transition-transform duration-300 shrink-0 ${
                        isStateOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </div>

                  {isStateOpen && (
                    <div className="absolute left-0 right-0 mt-1.5 bg-[#070b19] border border-blue-700/50 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.8)] z-100 max-h-40 overflow-y-auto custom-scrollbar backdrop-blur-2xl p-1 animate-fadeIn">
                      <div
                        onClick={() => {
                          setSelectedState('');
                          setStateSearch('');
                          setIsStateOpen(false);
                        }}
                        className="px-3 py-1.5 text-xs text-gray-400 hover:bg-blue-600/20 hover:text-white rounded-xl cursor-pointer transition"
                      >
                        Choose state / UT
                      </div>
                      {filteredStates.length > 0 ? (
                        filteredStates.map((loc, idx) => (
                          <div
                            key={idx}
                            onClick={() => {
                              setSelectedState(loc);
                              setStateSearch('');
                              setIsStateOpen(false);
                            }}
                            className={`px-3 py-1.5 text-xs rounded-xl cursor-pointer transition ${
                              selectedState === loc
                                ? 'bg-blue-600 text-white font-bold shadow-md'
                                : 'text-gray-200 hover:bg-blue-600/30 hover:text-white'
                            }`}
                          >
                            {loc}
                          </div>
                        ))
                      ) : (
                        <div className="px-3 py-1.5 text-xs text-gray-500 text-center">
                          No state found
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* 2. Festival Dropdown */}
                <div className="relative z-40" ref={festivalDropdownRef}>
                  <label className="block text-[10px] text-blue-400 font-semibold mb-1">
                    Select Festival
                  </label>
                  <div
                    onClick={() => setIsFestivalOpen(!isFestivalOpen)}
                    className="w-full bg-[#0d152c] border border-blue-800/60 rounded-xl pl-8 pr-3 py-2 text-xs text-white flex items-center justify-between cursor-pointer hover:border-blue-500 transition shadow-inner"
                  >
                    <CalendarIcon className="absolute left-2.5 w-3.5 h-3.5 text-blue-400 pointer-events-none" />
                    <input
                      type="text"
                      placeholder="Choose festival"
                      value={isFestivalOpen ? festivalSearch : selectedFestival || ""}
                      onChange={(e) => {
                        setFestivalSearch(e.target.value);
                        if (!isFestivalOpen) setIsFestivalOpen(true);
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsFestivalOpen(true);
                      }}
                      className="w-full bg-transparent outline-none text-white text-xs placeholder-gray-400 cursor-text pr-1"
                    />
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-blue-400 transition-transform duration-300 shrink-0 ${
                        isFestivalOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </div>

                  {isFestivalOpen && (
                    <div className="absolute left-0 right-0 mt-1.5 bg-[#070b19] border border-blue-700/50 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.8)] z-100 max-h-40 overflow-y-auto custom-scrollbar backdrop-blur-2xl p-1 animate-fadeIn">
                      <div
                        onClick={() => {
                          setSelectedFestival('');
                          setFestivalSearch('');
                          setIsFestivalOpen(false);
                        }}
                        className="px-3 py-1.5 text-xs text-gray-400 hover:bg-blue-600/20 hover:text-white rounded-xl cursor-pointer transition"
                      >
                        Choose festival
                      </div>
                      {filteredFestivals.length > 0 ? (
                        filteredFestivals.map((fest, idx) => (
                          <div
                            key={idx}
                            onClick={() => {
                              setSelectedFestival(fest);
                              setFestivalSearch('');
                              setIsFestivalOpen(false);
                            }}
                            className={`px-3 py-1.5 text-xs rounded-xl cursor-pointer transition ${
                              selectedFestival === fest
                                ? 'bg-blue-600 text-white font-bold shadow-md'
                                : 'text-gray-200 hover:bg-blue-600/30 hover:text-white'
                            }`}
                          >
                            {fest}
                          </div>
                        ))
                      ) : (
                        <div className="px-3 py-1.5 text-xs text-gray-500 text-center">
                          No festival found
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* 3. Month Dropdown */}
                <div className="relative z-40" ref={monthDropdownRef}>
                  <label className="block text-[10px] text-blue-400 font-semibold mb-1">
                    Select Month
                  </label>
                  <div
                    onClick={() => setIsMonthOpen(!isMonthOpen)}
                    className="w-full bg-[#0d152c] border border-blue-800/60 rounded-xl pl-8 pr-3 py-2 text-xs text-white flex items-center justify-between cursor-pointer hover:border-blue-500 transition shadow-inner select-none"
                  >
                    <CalendarIcon className="absolute left-2.5 w-3.5 h-3.5 text-blue-400 pointer-events-none" />
                    <span className="truncate pr-1">{selectedMonth || "Choose month"}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-blue-400 transition-transform duration-300 shrink-0 ${
                        isMonthOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </div>

                  {isMonthOpen && (
                    <div className="absolute left-0 right-0 mt-1.5 bg-[#070b19] border border-blue-700/50 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.8)] z-100 max-h-40 overflow-y-auto custom-scrollbar backdrop-blur-2xl p-1 animate-fadeIn">
                      <div
                        onClick={() => {
                          setSelectedMonth('');
                          setIsMonthOpen(false);
                        }}
                        className="px-3 py-1.5 text-xs text-gray-400 hover:bg-blue-600/20 hover:text-white rounded-xl cursor-pointer transition"
                      >
                        Choose month
                      </div>
                      {monthNames.map((m, idx) => (
                        <div
                          key={idx}
                          onClick={() => {
                            setSelectedMonth(m);
                            setIsMonthOpen(false);
                          }}
                          className={`px-3 py-1.5 text-xs rounded-xl cursor-pointer transition ${
                            selectedMonth === m
                              ? 'bg-blue-600 text-white font-bold shadow-md'
                              : 'text-gray-200 hover:bg-blue-600/30 hover:text-white'
                          }`}
                        >
                          {m}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* 4. Year Dropdown */}
                <div className="relative z-40" ref={yearDropdownRef}>
                  <label className="block text-[10px] text-blue-400 font-semibold mb-1">
                    Select Year
                  </label>
                  <div
                    onClick={() => setIsYearOpen(!isYearOpen)}
                    className="w-full bg-[#0d152c] border border-blue-800/60 rounded-xl pl-8 pr-3 py-2 text-xs text-white flex items-center justify-between cursor-pointer hover:border-blue-500 transition shadow-inner select-none"
                  >
                    <CalendarIcon className="absolute left-2.5 w-3.5 h-3.5 text-blue-400 pointer-events-none" />
                    <span className="truncate pr-1">{selectedYear || "Choose year"}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-blue-400 transition-transform duration-300 shrink-0 ${
                        isYearOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </div>

                  {isYearOpen && (
                    <div className="absolute left-0 right-0 mt-1.5 bg-[#070b19] border border-blue-700/50 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.8)] z-100 max-h-40 overflow-y-auto custom-scrollbar backdrop-blur-2xl p-1 animate-fadeIn">
                      <div
                        onClick={() => {
                          setSelectedYear('');
                          setIsYearOpen(false);
                        }}
                        className="px-3 py-1.5 text-xs text-gray-400 hover:bg-blue-600/20 hover:text-white rounded-xl cursor-pointer transition"
                      >
                        Choose year
                      </div>
                      {yearList.map((yr, idx) => (
                        <div
                          key={idx}
                          onClick={() => {
                            setSelectedYear(yr);
                            setIsYearOpen(false);
                          }}
                          className={`px-3 py-1.5 text-xs rounded-xl cursor-pointer transition ${
                            selectedYear === yr
                              ? 'bg-blue-600 text-white font-bold shadow-md'
                              : 'text-gray-200 hover:bg-blue-600/30 hover:text-white'
                          }`}
                        >
                          {yr}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* 5. Type Dropdown & Action Buttons (Search First, Reset Second) */}
                <div className="flex items-end gap-2 sm:col-span-2 lg:col-span-1 relative z-40 pr-1">
                  <div className="flex-1 relative" ref={typeDropdownRef}>
                    <label className="block text-[10px] text-blue-400 font-semibold mb-1">
                      Type
                    </label>
                    <div
                      onClick={() => setIsTypeOpen(!isTypeOpen)}
                      className="w-full bg-[#0d152c] border border-blue-800/60 rounded-xl px-3 py-2 pr-3 text-xs text-white flex items-center justify-between cursor-pointer hover:border-blue-500 transition shadow-inner select-none"
                    >
                      <span className="truncate pr-1">{selectedType || "All Types"}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-blue-400 transition-transform duration-300 shrink-0 ${
                          isTypeOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </div>

                    {isTypeOpen && (
                      <div className="absolute left-0 right-0 mt-1.5 bg-[#070b19] border border-blue-700/50 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.8)] z-100 max-h-40 overflow-y-auto custom-scrollbar backdrop-blur-2xl p-1 animate-fadeIn">
                        <div
                          onClick={() => {
                            setSelectedType('');
                            setIsTypeOpen(false);
                          }}
                          className="px-3 py-1.5 text-xs text-gray-400 hover:bg-blue-600/20 hover:text-white rounded-xl cursor-pointer transition"
                        >
                          All Types
                        </div>
                        {typeList.map((t, idx) => (
                          <div
                            key={idx}
                            onClick={() => {
                              setSelectedType(t);
                              setIsTypeOpen(false);
                            }}
                            className={`px-3 py-1.5 text-xs rounded-xl cursor-pointer transition ${
                              selectedType === t
                                ? 'bg-blue-600 text-white font-bold shadow-md'
                                : 'text-gray-200 hover:bg-blue-600/30 hover:text-white'
                            }`}
                          >
                            {t}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Search Button First */}
                  <button
                    onClick={handleSearchClick}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold p-2 rounded-xl text-xs flex items-center justify-center shadow-lg shadow-blue-600/30 transition cursor-pointer h-8 w-8 shrink-0"
                    title="Search"
                  >
                    <Search className="w-3.5 h-3.5" />
                  </button>

                  {/* Clear Filter Icon Button Second */}
                  <button
                    onClick={handleClearFilters}
                    title="Clear Filters"
                    className="bg-[#0d152c] border border-blue-800/60 hover:bg-red-950/40 hover:border-red-600/50 text-gray-300 hover:text-red-400 p-2 rounded-xl text-xs flex items-center justify-center transition cursor-pointer h-8 w-8 shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Cards Section with Slider Arrows */}
              <div className="space-y-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setActiveTab('Culture Festivals')}
                      className={`px-5 py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-2 ${
                        activeTab === 'Culture Festivals'
                          ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                          : 'bg-[#090e1f] border border-blue-950 text-gray-300 hover:border-blue-600/50'
                      }`}
                    >
                      🎊 Culture Festivals
                    </button>
                    <button
                      onClick={() => setActiveTab('Weeding')}
                      className={`px-5 py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-2 ${
                        activeTab === 'Weeding'
                          ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                          : 'bg-[#090e1f] border border-blue-950 text-gray-300 hover:border-blue-600/50'
                      }`}
                    >
                      💍 Weeding
                    </button>
                  </div>

                  {/* Slider Control Arrows */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => scrollSlider('left')}
                      className="w-8 h-8 rounded-xl bg-[#090e1f] border border-blue-900/60 flex items-center justify-center text-blue-400 hover:bg-blue-600 hover:text-white transition cursor-pointer shadow-md"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => scrollSlider('right')}
                      className="w-8 h-8 rounded-xl bg-[#090e1f] border border-blue-900/60 flex items-center justify-center text-blue-400 hover:bg-blue-600 hover:text-white transition cursor-pointer shadow-md"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Horizontal Sliding Cards Container */}
                <div
                  ref={sliderRef}
                  className="flex gap-4 overflow-x-auto hide-scrollbar pb-2 pt-1 scroll-smooth"
                >
                  {currentCards.length > 0 ? (
                    currentCards.map((fest, idx) => (
                      <div
                        key={idx}
                        className="bg-[#090e1f] border border-blue-950 rounded-3xl p-4 flex flex-col justify-between shadow-xl transition-all hover:border-blue-600/50 hover:shadow-blue-600/10 min-h-110 min-w-67.5 max-w-67.5 shrink-0"
                      >
                        <div>
                          <div className="relative h-40 w-full rounded-2xl overflow-hidden mb-3">
                            <Image src={fest.img} alt={fest.name} fill className="object-cover" />
                            <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />

                            <div className="absolute top-3 left-3 bg-blue-950/85 backdrop-blur-md border border-blue-500/30 text-blue-300 px-2.5 py-1 rounded-full text-[10px] font-semibold flex items-center gap-1">
                              <Sparkles className="w-3 h-3 text-blue-400" />
                              {fest.badge}
                            </div>

                            <button className="absolute top-3 right-3 w-7 h-7 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-black/60 transition cursor-pointer">
                              <Heart className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <h3 className="font-bold text-sm text-white mb-1.5">{fest.name}</h3>

                          <div className="space-y-1.5 mb-3">
                            <p className="text-xs text-blue-400 flex items-center gap-1 font-medium">
                              <MapPin className="w-3.5 h-3.5" /> {fest.location}
                            </p>
                            <p className="text-xs text-gray-400 flex items-center gap-1">
                              <CalendarIcon className="w-3.5 h-3.5 text-gray-500" /> {fest.date}
                            </p>
                          </div>

                          <p className="text-xs text-gray-300 leading-relaxed mb-4 line-clamp-2">
                            {fest.desc}
                          </p>
                        </div>

                        <div>
                          <div className="flex items-center justify-between border-t border-blue-950 pt-3 mb-3">
                            <span className="text-xs text-gray-400 flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5 text-blue-400" /> {fest.duration}
                            </span>
                            <div className="text-right">
                              <span className="text-sm font-extrabold text-white">
                                ₹{fest.price}
                              </span>
                              <span className="block text-[9px] text-gray-400">per person</span>
                            </div>
                          </div>

                          {/* LINK TO 2ND DETAILS PAGE */}
                          <Link
                            href="/festivals-culture-details/Holi"
                            className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-lg shadow-blue-600/25 transition cursor-pointer"
                          >
                            <span>View Details</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="w-full py-12 text-center text-gray-400 bg-[#090e1f] border border-blue-950 rounded-3xl">
                      <p className="text-sm font-semibold">
                        No packages available for your selected search/date.
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        Try resetting search filters or clicking different calendar dates.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Side (col-span-4): Calendar Widget */}
            <div className="xl:col-span-4 bg-[#070b19] border border-blue-600/40 backdrop-blur-2xl rounded-3xl p-5 shadow-[0_0_30px_rgba(0,149,255,0.15)] flex flex-col justify-between min-h-130">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/40">
                    <CalendarIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-base text-white tracking-wide">
                      Select <span className="text-blue-400">Travel Dates</span>
                    </h3>
                    <p className="text-[11px] text-gray-400">Plan your perfect getaway</p>
                  </div>
                </div>

                <div className="bg-[#050814] border border-blue-950 rounded-2xl p-4">
                  <div className="flex items-center justify-between mb-4">
                    <button
                      onClick={() => {
                        if (viewMode === 'days') handlePrevMonth();
                        else if (viewMode === 'months')
                          setCurrentDate(new Date(year - 1, month, 1));
                      }}
                      className="w-8 h-8 rounded-xl bg-[#090e1f] border border-blue-900/60 flex items-center justify-center text-blue-400 hover:bg-blue-600 hover:text-white transition cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setViewMode(viewMode === 'months' ? 'days' : 'months')}
                        className="group flex items-center gap-1 text-sm font-extrabold text-white tracking-wide hover:text-blue-400 transition cursor-pointer"
                      >
                        <span>{monthNames[month]}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 text-blue-400 transition-transform duration-300 ${
                            viewMode === 'months' ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      <button
                        onClick={() => setViewMode(viewMode === 'years' ? 'days' : 'years')}
                        className="group flex items-center gap-1 text-sm font-extrabold text-blue-400 tracking-wide hover:text-white transition cursor-pointer"
                      >
                        <span>{year}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 text-blue-400 transition-transform duration-300 ${
                            viewMode === 'years' ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </div>

                    <button
                      onClick={() => {
                        if (viewMode === 'days') handleNextMonth();
                        else if (viewMode === 'months')
                          setCurrentDate(new Date(year + 1, month, 1));
                      }}
                      className="w-8 h-8 rounded-xl bg-[#090e1f] border border-blue-900/60 flex items-center justify-center text-blue-400 hover:bg-blue-600 hover:text-white transition cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  {viewMode === 'months' && (
                    <div className="grid grid-cols-3 gap-2 py-2 h-66 content-center animate-fadeIn">
                      {monthNames.map((mName, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            setCurrentDate(new Date(year, idx, 1));
                            setViewMode('days');
                          }}
                          className={`py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                            month === idx
                              ? 'bg-blue-600 text-white shadow-md'
                              : 'bg-[#090e1f] border border-blue-950 text-gray-300 hover:border-blue-600'
                          }`}
                        >
                          {mName}
                        </button>
                      ))}
                    </div>
                  )}

                  {viewMode === 'years' && (
                    <div className="grid grid-cols-3 gap-3 py-16 h-66 content-center animate-fadeIn">
                      {yearList.map((yr) => (
                        <button
                          key={yr}
                          onClick={() => {
                            setCurrentDate(new Date(Number(yr), month, 1));
                            setViewMode('days');
                          }}
                          className={`py-4 rounded-xl text-sm font-bold transition cursor-pointer ${
                            year === Number(yr)
                              ? 'bg-blue-600 text-white shadow-lg'
                              : 'bg-[#090e1f] border border-blue-950 text-gray-300 hover:border-blue-600'
                          }`}
                        >
                          {yr}
                        </button>
                      ))}
                    </div>
                  )}

                  {viewMode === 'days' && (
                    <div className="h-66 flex flex-col justify-between animate-fadeIn">
                      <div className="grid grid-cols-7 text-center text-[11px] text-gray-400 font-semibold mb-1">
                        <span>Sun</span>
                        <span>Mon</span>
                        <span>Tue</span>
                        <span>Wed</span>
                        <span>Thu</span>
                        <span>Fri</span>
                        <span>Sat</span>
                      </div>

                      <div className="grid grid-cols-7 gap-1">
                        {calendarDays.map((item, idx) => {
                          const isToday =
                            item.isCurrentMonth &&
                            isCurrentMonthToday &&
                            currentDayNum === item.day;
                          const isClicked = item.isCurrentMonth && clickedDate === item.day;
                          const festival = getFestivalForDay(item.day, item.isCurrentMonth);

                          return (
                            <div
                              key={idx}
                              onClick={() => {
                                if (item.isCurrentMonth) {
                                  setClickedDate(clickedDate === item.day ? null : item.day);
                                  setAppliedFilters({
                                    state: '',
                                    festival: '',
                                    month: '',
                                    year: '',
                                    type: '',
                                  });
                                }
                              }}
                              className={`h-8 rounded-lg border flex flex-col items-center justify-center relative transition cursor-pointer ${
                                !item.isCurrentMonth
                                  ? 'opacity-30 border-transparent bg-transparent text-gray-600 pointer-events-none'
                                  : isToday
                                  ? 'bg-blue-600 border-blue-400 text-white shadow-lg shadow-blue-500/40 font-bold'
                                  : isClicked
                                  ? 'bg-blue-500/30 border-blue-400 text-blue-200 font-bold'
                                  : festival
                                  ? 'bg-[#090e1f] border-blue-950 text-blue-200'
                                  : 'bg-[#090e1f]/60 border-blue-950 text-gray-200 hover:border-blue-600/50'
                              }`}
                            >
                              {festival && !isClicked ? (
                                <span
                                  className="text-sm"
                                  title={typeof festival.name === 'string' ? festival.name : undefined}
                                >
                                  {festival.icon}
                                </span>
                              ) : (
                                <span className="text-xs">{item.day}</span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-gray-200">
                    <span className="text-blue-400">🪔</span> Festivals This Month
                  </div>
                  <div className="h-19">
                    {currentMonthFestivals.length > 0 ? (
                      <div className="grid grid-cols-4 gap-2 text-center text-[10px]">
                        {currentMonthFestivals.slice(0, 4).map((f, i) => (
                          <div
                            key={i}
                            onClick={() => {
                              setClickedDate(clickedDate === f.day ? null : f.day);
                              setAppliedFilters({
                                state: '',
                                festival: '',
                                month: '',
                                year: '',
                                type: '',
                              });
                            }}
                            className={`bg-[#050814] border rounded-xl p-1.5 flex flex-col items-center justify-center h-full cursor-pointer transition ${
                              clickedDate === f.day
                                ? 'border-blue-500 bg-blue-500/20 shadow-md'
                                : 'border-blue-950 hover:border-blue-600'
                            }`}
                          >
                            <span className="text-base mb-0.5">{f.icon}</span>
                            <span className="font-bold text-white">
                              {f.day} {monthNames[month].slice(0, 3)}
                            </span>
                            <span className="text-[9px] text-gray-400 truncate w-full" title={f.name}>
                              {f.name}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="flex items-center justify-center h-full bg-[#050814] border border-blue-950 rounded-xl px-2">
                        <p className="text-[11px] text-gray-400 text-center">
                          No major festivals listed for this month.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <button
                onClick={handleSearchClick}
                className="w-full py-3 bg-linear-to-r from-blue-600 via-blue-500 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-2xl text-xs font-extrabold flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(0,149,255,0.4)] transition cursor-pointer mt-4"
              >
                <Search className="w-4 h-4" />
                <span>Search Festivals</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-10 pb-6 border-t border-blue-900/40 mt-12">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center border border-blue-500/30 shrink-0">
                <Globe className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">Global Visitors Welcome</p>
                <p className="text-xs text-gray-400">Experience India&apos;s rich culture</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center border border-blue-500/30 shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">Safe & Trusted</p>
                <p className="text-xs text-gray-400">Verified travel partners</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center border border-blue-500/30 shrink-0">
                <Headphones className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">Local Experts</p>
                <p className="text-xs text-gray-400">Authentic experiences</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center border border-blue-500/30 shrink-0">
                <Leaf className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">Sustainable Travel</p>
                <p className="text-xs text-gray-400">Support local communities</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}