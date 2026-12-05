'use client';

import React, { useState } from 'react';
import {
  MapPin,
  Calendar,
  AlertTriangle,
  Search,
  CloudRain,
  Wind,
  Snowflake,
  Sun,
  Cloud,
  Info,
  ChevronRight,
} from 'lucide-react';

interface WeatherCardProps {
  city: string;
  state: string;
  temp: string;
  condition: string;
  icon: React.ReactNode;
  status: string;
  statusColor: string;
}

export default function TAlerts() {
  const [selectedDestination, setSelectedDestination] = useState('');
  const [alertType, setAlertType] = useState('All');

  return (
    <div className="lg:col-span-9 space-y-6">
      {/* Top Search & Filter Bar */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
        {/* Destination Filter */}
        <div className="space-y-1">
          <label className="text-[11px] font-bold text-blue-600 uppercase tracking-wider flex items-center gap-1">
            <MapPin size={12} /> Destination
          </label>
          <input
            type="text"
            placeholder="Search State / UT or City"
            value={selectedDestination}
            onChange={(e) => setSelectedDestination(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-700 focus:outline-none"
          />
        </div>

        {/* Date Filter */}
        <div className="space-y-1">
          <label className="text-[11px] font-bold text-blue-600 uppercase tracking-wider flex items-center gap-1">
            <Calendar size={12} /> Date
          </label>
          <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-700 focus:outline-none">
            <option>Select Date</option>
            <option>Today</option>
            <option>Tomorrow</option>
            <option>This Week</option>
          </select>
        </div>

        {/* Alert Type Filter & Search Button */}
        <div className="space-y-1">
          <label className="text-[11px] font-bold text-blue-600 uppercase tracking-wider flex items-center gap-1">
            <AlertTriangle size={12} /> Alert Type
          </label>
          <div className="flex items-center gap-2">
            <select
              value={alertType}
              onChange={(e) => setAlertType(e.target.value)}
              className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-700 focus:outline-none"
            >
              <option value="All">All Alerts</option>
              <option value="High">High Alert</option>
              <option value="Moderate">Moderate Alert</option>
              <option value="Low">Low Alert</option>
            </select>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-md transition">
              <Search size={14} /> Search
            </button>
          </div>
        </div>
      </div>

      {/* Active Weather Alerts Section */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="font-bold text-slate-900 text-base">Active Weather Alerts</h3>
            <p className="text-slate-500 text-xs">
              Critical and important alerts for your selected regions
            </p>
          </div>
          <span className="text-blue-600 text-xs font-semibold cursor-pointer hover:underline">
            View All Alerts
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* High Alert Card */}
          <div className="bg-rose-50/60 border border-rose-100 rounded-2xl p-4 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-rose-500 text-white flex items-center justify-center">
                  <CloudRain size={16} />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold text-rose-600 uppercase tracking-wider">
                    High Alert
                  </span>
                  <h4 className="font-bold text-slate-900 text-sm">
                    Heavy Rainfall Warning
                  </h4>
                </div>
              </div>
              <p className="text-slate-600 text-xs flex items-center gap-1 font-medium">
                <MapPin size={12} className="text-rose-500" /> Uttarakhand
              </p>
              <p className="text-slate-500 text-xs leading-relaxed">
                Heavy to very heavy rainfall expected in several parts of Uttarakhand. Landslides and road blockages likely.
              </p>
            </div>
            <div className="pt-3 border-t border-rose-200/50 flex justify-between items-center text-[11px] text-slate-500">
              <span>📅 2 Jun, 2025 • 10:00 AM</span>
              <span className="font-medium text-rose-600">Valid till 3 Jun, 6:00 PM</span>
            </div>
          </div>

          {/* Moderate Alert Card */}
          <div className="bg-amber-50/60 border border-amber-100 rounded-2xl p-4 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center">
                  <Wind size={16} />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold text-amber-600 uppercase tracking-wider">
                    Moderate Alert
                  </span>
                  <h4 className="font-bold text-slate-900 text-sm">
                    Strong Wind Advisory
                  </h4>
                </div>
              </div>
              <p className="text-slate-600 text-xs flex items-center gap-1 font-medium">
                <MapPin size={12} className="text-amber-500" /> Himachal Pradesh
              </p>
              <p className="text-slate-500 text-xs leading-relaxed">
                Strong surface winds reaching 40-50 kmph likely in high altitude areas. Travel with caution.
              </p>
            </div>
            <div className="pt-3 border-t border-amber-200/50 flex justify-between items-center text-[11px] text-slate-500">
              <span>📅 2 Jun, 2025 • 09:30 AM</span>
              <span className="font-medium text-amber-600">Valid till 2 Jun, 9:00 PM</span>
            </div>
          </div>

          {/* Low Alert Card */}
          <div className="bg-blue-50/60 border border-blue-100 rounded-2xl p-4 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center">
                  <Snowflake size={16} />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold text-blue-600 uppercase tracking-wider">
                    Low Alert
                  </span>
                  <h4 className="font-bold text-slate-900 text-sm">Snowfall Update</h4>
                </div>
              </div>
              <p className="text-slate-600 text-xs flex items-center gap-1 font-medium">
                <MapPin size={12} className="text-blue-500" /> Jammu & Kashmir
              </p>
              <p className="text-slate-500 text-xs leading-relaxed">
                Light to moderate snowfall expected in higher reaches. Temperature to drop significantly.
              </p>
            </div>
            <div className="pt-3 border-t border-blue-200/50 flex justify-between items-center text-[11px] text-slate-500">
              <span>📅 2 Jun, 2025 • 08:00 AM</span>
              <span className="font-medium text-blue-600">Valid till 4 Jun, 8:00 AM</span>
            </div>
          </div>
        </div>
      </div>

      {/* Destination Weather Snapshot Section */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="font-bold text-slate-900 text-base">
              Destination Weather Snapshot
            </h3>
            <p className="text-slate-500 text-xs">
              Current weather at popular destinations
            </p>
          </div>
          <span className="text-blue-600 text-xs font-semibold cursor-pointer flex items-center gap-1 hover:underline">
            View All Destinations <ChevronRight size={14} />
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          <WeatherCard
            city="Manali"
            state="Himachal Pradesh"
            temp="18°c"
            condition="Partly Cloudy"
            icon={<Cloud className="text-blue-400" size={24} />}
            status="No Alert"
            statusColor="bg-slate-100 text-slate-600"
          />
          <WeatherCard
            city="Leh"
            state="Ladakh"
            temp="12°c"
            condition="Sunny"
            icon={<Sun className="text-amber-500" size={24} />}
            status="Moderate Alert"
            statusColor="bg-amber-50 text-amber-600"
          />
          <WeatherCard
            city="Rishikesh"
            state="Uttarakhand"
            temp="24°c"
            condition="Light Rain"
            icon={<CloudRain className="text-blue-500" size={24} />}
            status="High Alert"
            statusColor="bg-rose-50 text-rose-600"
          />
          <WeatherCard
            city="Srinagar"
            state="Jammu & Kashmir"
            temp="9°c"
            condition="Snowfall"
            icon={<Snowflake className="text-sky-400" size={24} />}
            status="Low Alert"
            statusColor="bg-blue-50 text-blue-600"
          />
          <WeatherCard
            city="Shimla"
            state="Himachal Pradesh"
            temp="16°c"
            condition="Cloudy"
            icon={<Cloud className="text-slate-400" size={24} />}
            status="No Alert"
            statusColor="bg-slate-100 text-slate-600"
          />
        </div>
      </div>

      {/* Stay Safe Footer Banner */}
      <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0">
            <Info size={20} />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-xs">
              Stay Safe While Traveling
            </h4>
            <p className="text-slate-500 text-xs">
              Always check weather conditions before your trip and follow local advisories for a safe and enjoyable journey.
            </p>
          </div>
        </div>
        <button className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-semibold px-4 py-2 rounded-xl flex items-center gap-1 shrink-0 transition">
          Travel Safety Tips <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}

// Helper Weather Snapshot Card Component
function WeatherCard({
  city,
  state,
  temp,
  condition,
  icon,
  status,
  statusColor,
}: WeatherCardProps) {
  return (
    <div className="bg-slate-50/60 border border-slate-100 rounded-2xl p-4 flex flex-col justify-between space-y-3">
      <div>
        <h4 className="font-bold text-slate-900 text-sm">{city}</h4>
        <p className="text-[10px] text-slate-400">{state}</p>
      </div>

      <div className="flex items-center gap-3">
        {icon}
        <div>
          <span className="text-lg font-black text-slate-900">{temp}</span>
          <p className="text-[10px] text-slate-500">{condition}</p>
        </div>
      </div>

      <div className={`text-center py-1 rounded-lg text-[10px] font-bold ${statusColor}`}>
        {status}
      </div>
    </div>
  );
}