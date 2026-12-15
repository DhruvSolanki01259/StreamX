"use client";

import { Search, Bell } from "lucide-react";

export default function Navbar() {
  return (
    <header
      className="h-14 shrink-0 bg-[#09090d] border-b border-white/10
      px-3 sm:px-4 md:px-5 lg:px-6
      flex items-center justify-between gap-3"
    >
      {/* Search Bar */}
      <div className="relative flex-1 min-w-0 max-w-md">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
        />

        <input
          type="search"
          placeholder="Search movies, TV shows..."
          aria-label="Search"
          className="w-full h-9 bg-[#19191f] border border-white/5
            rounded-full pl-9 pr-3 sm:pr-4
            text-xs text-white placeholder:text-gray-500
            outline-none focus:border-rose-500/50 transition-colors"
        />
      </div>

      {/* Profile & Notification */}
      <div className="flex items-center gap-2 sm:gap-3 md:gap-4 shrink-0">
        {/* Notification */}
        <button
          aria-label="Notifications"
          className="relative w-8 h-8 sm:w-9 sm:h-9
            flex items-center justify-center rounded-full
            bg-[#19191f] text-gray-300 hover:text-white hover:border-r-rose-500 transition-colors"
        >
          <Bell size={17} />

          <span
            className="absolute top-1.5 right-1.5
            w-1.5 h-1.5 bg-rose-500 rounded-full"
          />
        </button>

        {/* Profile */}
        <button
          aria-label="Profile menu"
          className="flex items-center gap-1.5 sm:gap-2 group hover:border-r-rose-500"
        >
          <div
            className="w-8 h-8 rounded-full
            bg-linear-to-br from-gray-500 to-gray-800
            border border-white/20 flex items-center justify-center
            text-xs font-semibold"
          >
            D
          </div>
        </button>
      </div>
    </header>
  );
}
