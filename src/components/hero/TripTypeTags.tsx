"use client";

import { useState } from "react";

const tags = [
  "🏖 Beach",
  "🏔 Mountain",
  "⛰ Hill",
  "🌵 Desert",
  "🛣 Road Trip",
  "🌲 Offbeat",
  "🏞 Lakes",
  "🦁 Safari",
  "🏕 Camping",
  "🏛 Heritage",
  "🛕 Temple",
  "🌊 Island",
];

export default function TripTypeTags() {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((item) => item !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  return (
    <div className="mt-6">

      <div className="mb-4 flex items-center justify-between">

        <p className="text-sm font-semibold uppercase tracking-widest text-cyan-300">
          Popular Trip Types
        </p>

        <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-gray-300">
          {selectedTags.length} Selected
        </span>

      </div>

      <div className="flex flex-wrap gap-3">

        {tags.map((tag) => {
          const active = selectedTags.includes(tag);

          return (
            <button
              key={tag}
              type="button"
              onClick={() => toggleTag(tag)}
              className={`
                cursor-pointer
                select-none
                rounded-full
                border
                px-5
                py-3
                text-sm
                font-semibold
                backdrop-blur-xl
                transition-all
                duration-300
                active:scale-95

                ${
                  active
                    ? "border-cyan-400 bg-cyan-500/25 text-cyan-300 shadow-[0_0_25px_rgba(34,211,238,.35)] scale-105"
                    : "border-white/10 bg-white/5 text-gray-200 hover:scale-105 hover:border-cyan-400 hover:bg-cyan-500/10 hover:text-cyan-300"
                }
              `}
            >
              {active && (
                <span className="mr-1 font-bold">
                  ✓
                </span>
              )}

              {tag}
            </button>
          );
        })}

      </div>

      {selectedTags.length > 0 && (

        <div className="mt-6 rounded-2xl border border-cyan-400/20 bg-cyan-500/10 p-4 backdrop-blur-xl">

          <p className="text-sm font-semibold text-cyan-300">
            Selected Preferences
          </p>

          <div className="mt-3 flex flex-wrap gap-2">

            {selectedTags.map((tag) => (
              <span
                key={tag}
                className="
                  rounded-full
                  bg-cyan-500
                  px-3
                  py-1.5
                  text-xs
                  font-bold
                  text-white
                  shadow-lg
                "
              >
                {tag}
              </span>
            ))}

          </div>

        </div>

      )}

    </div>
  );
}