"use client";

import { useState } from "react";
import {
  MapPin,
  Wallet,
  Compass,
  Search,
} from "lucide-react";

export default function HeroSearchBox() {
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [destination, setDestination] = useState("");
  const [minBudget, setMinBudget] = useState("");
  const [maxBudget, setMaxBudget] = useState("");
  const [transport, setTransport] = useState("✈ Flight");
  const [tripType, setTripType] = useState("Solo");

  const tripTypes = [
    { icon: "🏖️", name: "Beach" },
    { icon: "⛰️", name: "Mountain" },
    { icon: "⛰️", name: "Hill" },
    { icon: "🌵", name: "Desert" },
    { icon: "🛣️", name: "Road Trip" },
    { icon: "🌲", name: "Offbeat" },
    { icon: "🏞️", name: "Lakes" },
    { icon: "🦁", name: "Safari" },
    { icon: "🏕️", name: "Camping" },
    { icon: "🏛️", name: "Heritage" },
    { icon: "🛕", name: "Temple" },
    { icon: "🌊", name: "Island" },
  ];

  const toggleTripType = (name: string) => {
    setSelectedTypes((prev) =>
      prev.includes(name)
        ? prev.filter((item) => item !== name)
        : [...prev, name]
    );
  };

  return (
    <div className="mx-auto mt-8 w-full max-w-[1380px]">
      {/* =====================================================
          HEADER
      ===================================================== */}
      <div className="mb-4 px-2 text-center sm:text-left">
        <h2 className="text-[20px] font-bold tracking-[-0.4px] text-white drop-shadow sm:text-[22px]">
          ✈ Plan Your Trip
        </h2>
        <p className="mt-1 text-[12px] leading-5 text-white/80 drop-shadow sm:text-[13px]">
          Tell us your preferences and we'll create your perfect itinerary.
        </p>
      </div>

      {/* =====================================================
          FLOATING PILL SEARCH BAR
      ===================================================== */}
      <div className="w-full rounded-[24px] bg-white p-2.5 shadow-[0_20px_50px_rgba(15,23,42,0.25)] sm:p-3">
        <div className="grid grid-cols-1 items-center gap-2 md:grid-cols-[1.3fr_1.4fr_1fr_1fr_auto] md:gap-0">
          
          {/* FIELD 1: DESTINATION */}
          <div className="group relative flex flex-col justify-center rounded-[16px] px-4 py-2 transition hover:bg-slate-50 md:border-r md:border-slate-100">
            <span className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#0284C7] uppercase">
              <MapPin size={12} className="text-[#0284C7]" />
              Destination
            </span>
            <input
              type="text"
              list="india-destinations"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="Search State / UT"
              className="mt-0.5 w-full bg-transparent text-[13.5px] font-semibold text-[#0F172A] outline-none placeholder:font-normal placeholder:text-[#0F172A]/40"
            />
            <datalist id="india-destinations">
              <option value="Andaman and Nicobar Islands" />
              <option value="Andhra Pradesh" />
              <option value="Arunachal Pradesh" />
              <option value="Assam" />
              <option value="Bihar" />
              <option value="Chandigarh" />
              <option value="Chhattisgarh" />
              <option value="Dadra and Nagar Haveli and Daman and Diu" />
              <option value="Delhi" />
              <option value="Goa" />
              <option value="Gujarat" />
              <option value="Haryana" />
              <option value="Himachal Pradesh" />
              <option value="Jammu and Kashmir" />
              <option value="Jharkhand" />
              <option value="Karnataka" />
              <option value="Kerala" />
              <option value="Ladakh" />
              <option value="Lakshadweep" />
              <option value="Madhya Pradesh" />
              <option value="Maharashtra" />
              <option value="Manipur" />
              <option value="Meghalaya" />
              <option value="Mizoram" />
              <option value="Nagaland" />
              <option value="Odisha" />
              <option value="Puducherry" />
              <option value="Punjab" />
              <option value="Rajasthan" />
              <option value="Sikkim" />
              <option value="Tamil Nadu" />
              <option value="Telangana" />
              <option value="Tripura" />
              <option value="Uttar Pradesh" />
              <option value="Uttarakhand" />
              <option value="West Bengal" />
            </datalist>
          </div>

          {/* FIELD 2: BUDGET RANGE */}
          <div className="group relative flex flex-col justify-center rounded-[16px] px-4 py-2 transition hover:bg-slate-50 md:border-r md:border-slate-100">
            <span className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#0284C7] uppercase">
              <Wallet size={12} className="text-[#0284C7]" />
              Budget Range
            </span>
            <div className="mt-0.5 flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0F172A]">
              <input
                type="number"
                value={minBudget}
                onChange={(e) => setMinBudget(e.target.value)}
                placeholder="₹ Min"
                min="5000"
                step="2500"
                className="w-full bg-transparent outline-none placeholder:font-normal placeholder:text-[#0F172A]/40"
              />
              <span className="text-slate-300">-</span>
              <input
                type="number"
                value={maxBudget}
                onChange={(e) => setMaxBudget(e.target.value)}
                placeholder="₹ Max"
                min="5000"
                step="2500"
                className="w-full bg-transparent outline-none placeholder:font-normal placeholder:text-[#0F172A]/40"
              />
            </div>
          </div>

          {/* FIELD 3: PREFERRED TRANSPORT */}
          <div className="group relative flex flex-col justify-center rounded-[16px] px-4 py-2 transition hover:bg-slate-50 md:border-r md:border-slate-100">
            <span className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#0284C7] uppercase">
              Transport
            </span>
            <select
              value={transport}
              onChange={(e) => setTransport(e.target.value)}
              className="mt-0.5 w-full cursor-pointer bg-transparent text-[13.5px] font-semibold text-[#0F172A] outline-none"
            >
              <option value="✈ Flight">✈ Flight</option>
              <option value="🚆 Train">🚆 Train</option>
              <option value="🚌 Bus">🚌 Bus</option>
              <option value="🚗 Car">🚗 Car</option>
              <option value="🏍 Bike">🏍 Bike</option>
            </select>
          </div>

          {/* FIELD 4: TRIP TYPE */}
          <div className="group relative flex flex-col justify-center rounded-[16px] px-4 py-2 transition hover:bg-slate-50">
            <span className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#0284C7] uppercase">
              <Compass size={12} className="text-[#0284C7]" />
              Trip Type
            </span>
            <select
              value={tripType}
              onChange={(e) => setTripType(e.target.value)}
              className="mt-0.5 w-full cursor-pointer bg-transparent text-[13.5px] font-semibold text-[#0F172A] outline-none"
            >
              <option value="Solo">Solo</option>
              <option value="Couple">Couple</option>
              <option value="Friends">Friends</option>
              <option value="Family">Family</option>
              <option value="Group">Group</option>
            </select>
          </div>

          {/* FIELD 5: SEARCH BUTTON */}
          <div className="p-1">
            <button
              type="button"
              className="flex h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-[18px] bg-[#0284C7] px-7 text-[14px] font-bold text-white shadow-[0_8px_20px_rgba(2,132,199,0.35)] transition-all duration-200 hover:bg-[#0369a1] active:scale-[0.98] md:w-auto"
            >
              <Search size={17} strokeWidth={2.5} />
              <span>Search</span>
            </button>
          </div>

        </div>
      </div>

      {/* =====================================================
          POPULAR TRIP TYPES CHIPS
      ===================================================== */}
      <div className="mt-5 px-1">
        <div className="mb-2.5 text-center sm:text-left">
          <h3 className="text-[14px] font-bold tracking-wider text-[#eceff7]">
            POPULAR TRIP TYPES
          </h3>
        </div>

        <div className="flex flex-nowrap items-center gap-2.5 overflow-x-auto pb-2 pl-[10px] scrollbar-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {tripTypes.map((type) => {
            const isSelected = selectedTypes.includes(type.name);

            return (
              <button
                key={type.name}
                type="button"
                onClick={() => toggleTripType(type.name)}
                aria-pressed={isSelected}
                className={`
                  flex
                  h-[40px]
                  shrink-0
                  items-center
                  justify-center
                  gap-1.5
                  rounded-full
                  border
                  px-4
                  text-[12.5px]
                  font-semibold
                  whitespace-nowrap
                  backdrop-blur-md
                  transition-all
                  duration-200
                  active:scale-[0.98]

                  ${
                    isSelected
                      ? `
                        border-[#0284C7]
                        bg-[#0284C7]/20
                        text-white
                        shadow-[0_0_15px_rgba(2,132,199,0.3)]
                      `
                      : `
                        border-white/20
                        bg-white/10
                        text-white/90
                        hover:border-[#38BDF8]
                        hover:bg-white/20
                        hover:text-white
                      `
                  }
                `}
              >
                <span className="text-[14px]">{type.icon}</span>
                <span>{type.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* =====================================================
          PLAN BUTTON
      ===================================================== */}
      <button
        type="button"
        className="
          mt-4
          flex
          h-[48px]
          w-full
          cursor-pointer
          items-center
          justify-center
          rounded-[14px]
          bg-[#22b3f6]
          text-[13px]
          font-bold
          text-white
          shadow-[0_8px_25px_rgba(2,132,199,0.25)]
          transition-all
          duration-200
          hover:-translate-y-0.5
          hover:bg-[#0693d0]
          hover:text-[#0F172A]
          hover:shadow-[0_12px_35px_rgba(2,132,199,0.35)]
          active:translate-y-0
        "
      >
        🚀 Plan My Trip Within My Preference
      </button>
    </div>
  );
}