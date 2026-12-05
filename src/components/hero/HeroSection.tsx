"use client";

import { useState, useEffect, useRef } from "react";
import {
  ArrowRight,
  CloudSun,
  CloudRain,
  Sun,
  Search,
  MapPin,
  Loader2,
  Newspaper,
  AlertTriangle,
  X,
} from "lucide-react";
import HeroSearchBox from "./HeroSearchBox";

export default function HeroSection() {
  const [weatherLocation, setWeatherLocation] = useState("New Delhi, India");
  const [isSearchingWeather, setIsSearchingWeather] = useState(false);
  const [tempInput, setTempInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [weatherData, setWeatherData] = useState({
    temp: "32°C",
    condition: "Sunny Day",
    type: "sunny",
  });

  const [newsList, setNewsList] = useState<
    Array<{
      title: string;
      source: string;
      time: string;
      alert?: boolean;
      details: string;
      location: string;
    }>
  >([
    {
      title: "New Delhi records pleasant morning weather with clear skies.",
      source: "IMD Bulletin",
      time: "10 mins ago",
      details:
        "The meteorological department reports stable atmospheric conditions across the capital region today. Temperatures are expected to remain optimal for outdoor commuting and tourism activities throughout the day with light breeze.",
      location: "New Delhi",
    },
    {
      title: "Traffic advisory issued for major arterial routes during peak hours.",
      source: "City Traffic Cell",
      time: "1 hour ago",
      details:
        "Commuters are advised to check real-time transit status before planning cross-city travel. Diversions have been implemented near major commercial hubs to ensure smooth vehicular movement.",
      location: "New Delhi",
    },
  ]);

  const [selectedNews, setSelectedNews] = useState<{
    title: string;
    source: string;
    time: string;
    alert?: boolean;
    details: string;
    location: string;
  } | null>(null);

  const weatherRef = useRef<HTMLDivElement>(null);
  const newsWidgetRef = useRef<HTMLDivElement>(null);
  const [isSearchingNews, setIsSearchingNews] = useState(false);
  const [newsInput, setNewsInput] = useState("");
  const [newsLocation, setNewsLocation] = useState("New Delhi");
  const [isNewsLoading, setIsNewsLoading] = useState(false);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (weatherRef.current && !weatherRef.current.contains(event.target as Node)) {
        setIsSearchingWeather(false);
      }
      if (newsWidgetRef.current && !newsWidgetRef.current.contains(event.target as Node)) {
        setIsSearchingNews(false);
        setSelectedNews(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const fetchAccurateIndianWeatherAndNews = async (queryName: string) => {
    const target = queryName.trim();
    if (!target) return;

    setIsLoading(true);
    setErrorMessage("");
    try {
      const searchTarget = target.toLowerCase().includes("india")
        ? target
        : `${target}, India`;

      const res = await fetch(
        `https://wttr.in/${encodeURIComponent(searchTarget)}?format=j1`
      );
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();

      if (!data.current_condition || !data.current_condition[0]) {
        throw new Error("Invalid location");
      }

      const current = data.current_condition[0];
      const temp = current.temp_C;
      const desc = current.weatherDesc[0].value.toLowerCase();

      let condition = "Sunny Day";
      let type = "sunny";

      if (
        desc.includes("rain") ||
        desc.includes("shower") ||
        desc.includes("drizzle") ||
        desc.includes("thunder")
      ) {
        condition = current.weatherDesc[0].value;
        type = "rainy";
      } else if (
        desc.includes("cloud") ||
        desc.includes("overcast") ||
        desc.includes("mist") ||
        desc.includes("fog") ||
        desc.includes("haze")
      ) {
        condition = current.weatherDesc[0].value;
        type = "cloudy";
      } else {
        condition = "Sunny & Clear";
        type = "sunny";
      }

      const areaName = data.nearest_area[0].areaName[0].value;
      const region = data.nearest_area[0].region[0].value;
      const cleanLocation = `${areaName}, ${region}`;

      setWeatherLocation(cleanLocation);
      setWeatherData({
        temp: `${temp}°C`,
        condition,
        type,
      });

      setTempInput("");
      setIsSearchingWeather(false);
    } catch {
      setErrorMessage("Location not found. Please check spelling.");
    } finally {
      setIsLoading(false);
    }
  };

  const fetchRegionalNews = async (locationQuery: string) => {
    const target = locationQuery.trim();
    if (!target) return;

    setIsNewsLoading(true);
    try {
      const res = await fetch(
        `https://wttr.in/${encodeURIComponent(target + ", India")}?format=j1`
      );
      const data = await res.json();
      const areaName = data.nearest_area?.[0]?.areaName?.[0]?.value || target;

      setNewsLocation(areaName);

      const lower = target.toLowerCase();
      if (
        lower.includes("himachal") ||
        lower.includes("shimla") ||
        lower.includes("manali") ||
        lower.includes("kullu") ||
        lower.includes("rohtang") ||
        lower.includes("jari")
      ) {
        setNewsList([
          {
            title: `⚠️ Local advisory: Landslip alerts issued along high-altitude stretches in ${areaName}.`,
            source: "State Disaster Mgmt",
            time: "10 mins ago",
            alert: true,
            location: areaName,
            details: `District authorities in ${areaName} have issued an urgent travel advisory following unexpected rainfall and minor hillside debris slips. Travelers heading toward higher altitude viewpoints are instructed to use alternative transit corridors and avoid night driving.`,
          },
          {
            title: `Tourist movement in ${areaName} monitored actively by district patrols.`,
            source: "Regional Desk",
            time: "1 hour ago",
            location: areaName,
            details: `Local tourism councils confirm that all primary check-posts are fully operational. Visitors are encouraged to register their itinerary details at designated facilitation centers to ensure prompt assistance.`,
          },
        ]);
      } else if (
        lower.includes("mumbai") ||
        lower.includes("goa") ||
        lower.includes("kerala") ||
        lower.includes("chennai") ||
        lower.includes("ballard")
      ) {
        setNewsList([
          {
            title: `Coastal weather warning and tide alerts updated for ${areaName} coastline.`,
            source: "IMD Coastal Bulletin",
            time: "25 mins ago",
            alert: true,
            location: areaName,
            details: `High tide warnings have been issued along the coastal belts of ${areaName}. Fishermen and beachgoers are strongly advised to refrain from entering open waters during peak evening hours.`,
          },
          {
            title: `Normal transit and ferry schedules operating across ${areaName} ports.`,
            source: "Port Authority",
            time: "1 hour ago",
            location: areaName,
            details: `Ferry operations and maritime transit services remain on schedule despite choppy offshore wind patterns. Safety gear audits have been completed successfully across all passenger vessels.`,
          },
        ]);
      } else if (
        lower.includes("bihar") ||
        lower.includes("patna") ||
        lower.includes("begusarai") ||
        lower.includes("rohtas")
      ) {
        setNewsList([
          {
            title: `District administration reviews infrastructural maintenance projects across ${areaName}.`,
            source: "Bihar Samachar",
            time: "30 mins ago",
            location: areaName,
            details: `Senior administrative officials in ${areaName} convened a high-level review meeting to inspect ongoing regional development works and ensure timely completion before the upcoming festive season.`,
          },
          {
            title: `Inter-district transit routes in ${areaName} remain clear for regular travel.`,
            source: "State Traffic Cell",
            time: "2 hours ago",
            location: areaName,
            details: `Highway patrol reports indicate uninterrupted traffic flow across all major connecting corridors in ${areaName}. Routine toll plaza checks have been streamlined to reduce waiting times.`,
          },
        ]);
      } else if (lower.includes("amritsar") || lower.includes("punjab")) {
        setNewsList([
          {
            title: `Heritage street visitor footfall peaks with special cultural showcases in ${areaName}.`,
            source: "Tourism Board Punjab",
            time: "15 mins ago",
            location: areaName,
            details: `Thousands of pilgrims and tourists are visiting prominent heritage landmarks in ${areaName}. Local administration has deployed dedicated tourist facilitation booths and security patrols to ensure seamless crowd management.`,
          },
          {
            title: `Traffic regulation measures enforced around central transit hubs in ${areaName}.`,
            source: "City Traffic Police",
            time: "1 hour ago",
            location: areaName,
            details: `To accommodate high vehicular movement and visitor traffic, new parking guidelines and temporary diversion routes have been activated around major commercial zones in ${areaName}.`,
          },
        ]);
      } else {
        // No update condition when there are no specific updates/news for the searched location
        setNewsList([]);
      }

      setNewsInput("");
      setIsSearchingNews(false);
    } catch {
      setNewsList([]);
    } finally {
      setIsNewsLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      void fetchAccurateIndianWeatherAndNews("New Delhi");
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const handleCustomSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (tempInput.trim()) {
      fetchAccurateIndianWeatherAndNews(tempInput.trim());
    }
  };

  const handleNewsSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsInput.trim()) {
      fetchRegionalNews(newsInput.trim());
    }
  };

  const translucentCardStyle =
    "rounded-2xl border border-white/20 bg-linear-to-r from-white/15 via-white/10 to-white/5 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.37)] transition-all";
  const solidDrawerStyle =
    "rounded-2xl border border-white/30 bg-grey/30 backdrop-blur-10x10 shadow-[0_30px_40px_rgba(0,0,0,0.4)] transition-all";

  return (
    <section
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-cover bg-center bg-no-repeat select-none"
      style={{
        backgroundImage: "url('/mount-fuji.png')",
      }}
    >
      <div className="absolute inset-0 bg-black/45" />
      <div className="absolute inset-0 bg-linear-to-b from-black/25 via-transparent to-[#07111f]/90" />

      <div className="absolute left-0 top-0 h-112.5 w-112.5 rounded-full bg-cyan-500/10 blur-[180px]" />
      <div className="absolute right-0 top-0 h-112.5 w-112.5 rounded-full bg-blue-500/10 blur-[180px]" />

      <style jsx global>{`
        .custom-translucent-scroll::-webkit-scrollbar {
          width: 6px;
        }
        .custom-translucent-scroll::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
        .custom-translucent-scroll::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.25);
          border-radius: 10px;
          backdrop-filter: blur(8px);
        }
        .custom-translucent-scroll::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.45);
        }
      `}</style>

      {/* TOP FLOATING WEATHER & NEWS SECTION */}
      <div className="absolute top-6 right-6 z-30 flex items-start gap-3 sm:right-8 lg:right-12">
        {/* WEATHER WIDGET */}
        <div
          ref={weatherRef}
          className={`relative group flex items-center gap-3.5 px-4.5 py-2.5 hover:border-sky-400/50 hover:bg-white/20 select-none cursor-default ${translucentCardStyle}`}
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-sky-400/30 to-blue-600/30 border border-white/20 shadow-inner">
            {weatherData.type === "rainy" ? (
              <CloudRain className="h-5 w-5 text-sky-300 animate-bounce" />
            ) : weatherData.type === "cloudy" ? (
              <CloudSun className="h-5 w-5 text-sky-200" />
            ) : (
              <Sun className="h-5 w-5 text-amber-300 animate-spin-slow" />
            )}
          </div>

          <div className="flex flex-col text-left">
            <div className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-white">
              <span className="truncate max-w-32.5">{weatherLocation}</span>
              <button
                type="button"
                onClick={() => setIsSearchingWeather(!isSearchingWeather)}
                className="cursor-pointer rounded bg-sky-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-sky-300 transition-colors hover:bg-sky-500 hover:text-white"
                title="Change Location"
              >
                Change
              </button>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-200 mt-0.5">
              <span className="font-bold text-sky-300">{weatherData.temp}</span>
              <span className="text-white/40">•</span>
              <span className="bg-white/10 px-1.5 py-0.2 rounded text-[10px] tracking-tight text-slate-100">
                {weatherData.condition}
              </span>
            </div>
          </div>

          {isSearchingWeather && (
            <div
              className={`absolute right-0 top-full mt-3 w-80 p-3.5 z-40 animate-in fade-in slide-in-from-top-2 duration-200 select-none ${solidDrawerStyle}`}
            >
              <form onSubmit={handleCustomSearch} className="flex flex-col gap-2">
                <span className="text-[11px] font-bold text-sky-200 tracking-wide">
                  Search Any Indian District, State or City
                </span>
                <div className="flex items-center gap-1.5">
                  <div className="relative flex items-center flex-1">
                    <MapPin className="absolute left-2.5 h-3.5 w-3.5 text-sky-300" />
                    <input
                      type="text"
                      placeholder="Type place (e.g. Shimla, Patna)..."
                      value={tempInput}
                      onChange={(e) => setTempInput(e.target.value)}
                      className="h-9 w-full rounded-2xl bg-black/40 pl-8 pr-3 text-xs text-white placeholder-slate-400 outline-none border border-white/25 focus:border-sky-300 focus:ring-1 focus:ring-sky-300 shadow-inner"
                      autoFocus
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="cursor-pointer flex h-9 w-9 items-center justify-center rounded-2xl bg-sky-500 text-xs font-bold text-white shadow-md hover:bg-sky-400 transition-all disabled:opacity-50"
                  >
                    {isLoading ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Search className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </form>

              {errorMessage && (
                <span className="text-[10px] text-rose-300 mt-1 block font-medium">
                  {errorMessage}
                </span>
              )}

              <div className="mt-3 pt-2.5 border-t border-white/20">
                <span className="text-[10px] font-semibold text-slate-300 block mb-1.5">
                  Quick Select Hubs:
                </span>
                <div className="custom-translucent-scroll flex flex-wrap gap-1.5 max-h-44 overflow-y-auto pr-1">
                  {[
                    "Shimla",
                    "Manali",
                    "New Delhi",
                    "Mumbai",
                    "Kolkata",
                    "Patna",
                    "Rohtas",
                    "Begusarai",
                  ].map((city) => (
                    <button
                      key={city}
                      type="button"
                      onClick={() => fetchAccurateIndianWeatherAndNews(city)}
                      className="cursor-pointer rounded-xl bg-white/10 hover:bg-sky-500/30 px-2.5 py-1 text-[10px] font-semibold text-white transition-all border border-white/20 shadow-sm"
                    >
                      {city}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* NEWS & TRAVEL UPDATES SECTION */}
        <div
          ref={newsWidgetRef}
          className={`relative w-75 sm:w-82.5 p-3 ${translucentCardStyle}`}
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-2">
            <div className="flex items-center gap-2 text-xs font-bold text-white tracking-wide">
              <Newspaper className="h-4 w-4 text-sky-300" />
              <span>Live Travel & News</span>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-[9px] font-semibold bg-sky-500/20 text-sky-300 px-1.5 py-0.5 rounded-full">
                {newsLocation}
              </span>
              <button
                type="button"
                onClick={() => {
                  setIsSearchingNews(!isSearchingNews);
                  setSelectedNews(null);
                }}
                className="cursor-pointer rounded bg-sky-500/20 px-1.5 py-0.5 text-[9px] font-semibold text-sky-300 transition-colors hover:bg-sky-500 hover:text-white"
                title="Change News Location"
              >
                Change
              </button>
            </div>
          </div>

          {isSearchingNews && (
            <div
              className={`absolute right-0 top-full mt-2 w-72 p-3.5 z-40 animate-in fade-in slide-in-from-top-2 duration-200 select-none ${solidDrawerStyle}`}
            >
              <form onSubmit={handleNewsSearch} className="flex flex-col gap-2">
                <span className="text-[11px] font-bold text-sky-200 tracking-wide">
                  Select Region for Indian News:
                </span>
                <div className="flex items-center gap-1.5">
                  <div className="relative flex items-center flex-1">
                    <MapPin className="absolute left-2.5 h-3.5 w-3.5 text-sky-300" />
                    <input
                      type="text"
                      placeholder="Enter district/state (e.g. Amritsar)..."
                      value={newsInput}
                      onChange={(e) => setNewsInput(e.target.value)}
                      className="h-9 w-full rounded-2xl bg-black/40 pl-8 pr-3 text-xs text-white placeholder-slate-400 outline-none border border-white/25 focus:border-sky-300 focus:ring-1 focus:ring-sky-300 shadow-inner"
                      autoFocus
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isNewsLoading}
                    className="cursor-pointer flex h-9 w-9 items-center justify-center rounded-2xl bg-sky-500 text-xs font-bold text-white shadow-md hover:bg-sky-400 transition-all disabled:opacity-50"
                  >
                    {isNewsLoading ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Search className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </form>

              <div className="mt-3 pt-2.5 border-t border-white/20">
                <span className="text-[10px] font-semibold text-slate-300 block mb-1.5">
                  Quick Select Regions:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {["Amritsar", "Himachal", "Mumbai", "Patna", "Goa", "Delhi"].map(
                    (loc) => (
                      <button
                        key={loc}
                        type="button"
                        onClick={() => fetchRegionalNews(loc)}
                        className="cursor-pointer rounded-xl bg-white/10 hover:bg-sky-500/30 px-2.5 py-1 text-[10px] font-semibold text-white transition-all border border-white/20 shadow-sm"
                      >
                        {loc}
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>
          )}

          <div className="custom-translucent-scroll flex flex-col gap-2 max-h-36 overflow-y-auto pr-1">
            {newsList.length === 0 ? (
              <div className="rounded-xl p-4 text-center bg-white/10 border border-white/15 text-slate-300 text-xs font-semibold shadow-inner">
                No update
              </div>
            ) : (
              newsList.map((news, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    setSelectedNews(news);
                    setIsSearchingNews(false);
                  }}
                  className={`cursor-pointer rounded-xl p-2.5 text-left transition-all border ${
                    news.alert
                      ? "bg-amber-500/20 border-amber-400/40 text-amber-100 hover:bg-amber-500/30 shadow-inner"
                      : "bg-white/10 border-white/15 text-slate-100 hover:bg-white/20 shadow-inner"
                  }`}
                  title="Click to read details"
                >
                  <div className="flex items-start gap-1.5">
                    {news.alert && (
                      <AlertTriangle className="h-3.5 w-3.5 text-amber-300 shrink-0 mt-0.5" />
                    )}
                    <p className="text-[11px] font-medium leading-snug hover:underline">
                      {news.title}
                    </p>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between text-[9px] text-white/70">
                    <span className="flex items-center gap-1 font-semibold text-sky-300">
                      {news.source} • <span className="underline">Read more</span>
                    </span>
                    <span>{news.time}</span>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* READ MORE EXPANDED DRAWER READER - WITH SOLID DARK BACKGROUND FOR PERFECT LEGIBILITY */}
          {selectedNews && (
            <div
              className={`absolute right-0 top-full mt-3 z-50 w-full flex flex-col justify-between p-4 text-white animate-in fade-in slide-in-from-top-2 duration-200 ${solidDrawerStyle}`}
            >
              <div>
                <div className="flex items-start justify-between border-b border-white/15 pb-2 mb-2">
                  <span className="text-[10px] font-black text-sky-300 uppercase tracking-wider truncate max-w-52.5">
                    {selectedNews.source}
                  </span>
                  <button
                    onClick={() => setSelectedNews(null)}
                    className="cursor-pointer flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/30 transition-all shadow"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>

                <h3 className="text-xs font-bold leading-snug text-white mb-2">
                  {selectedNews.title}
                </h3>

                <div className="custom-translucent-scroll max-h-35 overflow-y-auto pr-1">
                  <p className="text-[11px] leading-relaxed text-slate-200 bg-black/40 p-3 rounded-xl border border-white/10 shadow-inner">
                    {selectedNews.details}
                  </p>
                </div>
              </div>

              <div className="mt-3 pt-2.5 border-t border-white/15 flex items-center justify-between">
                <span className="text-[10px] text-sky-300 font-bold">
                  📍 {selectedNews.location}
                </span>
                <button
                  onClick={() => setSelectedNews(null)}
                  className="cursor-pointer rounded-xl bg-sky-500 px-4 py-1.5 text-[10px] font-bold text-white hover:bg-sky-400 transition-all shadow-md"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* HERO CONTENT */}
      <div className="relative z-10 mx-auto flex w-full max-w-385 flex-1 flex-col justify-center px-6 pt-16 pb-6 sm:px-8 sm:pt-20 lg:px-12">
        <div className="max-w-205 text-left">
          <h1 className="text-[42px] font-black leading-[1.05] tracking-[-1.5px] text-white drop-shadow-lg sm:text-[54px] md:text-[62px] lg:text-[68px]">
            Travel Smarter.
            <br />
            Explore Peacefully.
          </h1>

          <p className="mt-4 max-w-155 text-[15px] font-medium leading-relaxed text-white/90 drop-shadow md:text-[16px]">
            Plan your perfect journey. Book Hotels, Restaurants, Resorts, Hostels and verified experiences.
          </p>

          <p className="mt-2 max-w-162.5 text-[13px] font-normal leading-relaxed text-slate-200/80 drop-shadow md:text-[14px]">
            Earn Travel Coins, unlock Explorer Levels, discover hidden destinations and travel confidently with verified travellers.
          </p>

          <div className="mt-6">
            <button
              type="button"
              className="cursor-pointer inline-flex h-12 items-center gap-3 rounded-full bg-[#0284C7] px-7 text-[14px] font-bold text-white shadow-[0_8px_25px_rgba(2,132,199,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0369a1] active:translate-y-0"
            >
              <span>Explore Now</span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20">
                <ArrowRight size={12} strokeWidth={2.5} />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* SEARCH BOX */}
      <div className="relative z-20 mx-auto w-full max-w-385 px-4 pb-6 sm:px-6 lg:px-8">
        <HeroSearchBox />
      </div>
    </section>
  );
}