"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  House,
  Clapperboard,
  Tv,
  Bookmark,
  Search,
  Settings,
  Play,
} from "lucide-react";
import PremiumCard from "./PremiumCard";

const navigation = [
  { name: "Home", href: "/", icon: House },
  { name: "Movies", href: "/movies", icon: Clapperboard },
  { name: "TV Shows", href: "/tv", icon: Tv },
  { name: "My List", href: "/list", icon: Bookmark },
  { name: "Search", href: "/search", icon: Search },
];

const secondaryNavigation = [
  { name: "Settings", href: "/settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  const renderNavigation = (items: typeof navigation) => {
    return items.map((item) => {
      const Icon = item.icon;

      const isActive =
        pathname === item.href ||
        (item.href !== "/" && pathname.startsWith(`${item.href}/`));

      return (
        <Link
          key={item.name}
          href={item.href}
          title={item.name}
          aria-label={item.name}
          className={`flex items-center justify-center lg:justify-start
            gap-3 px-2 lg:px-3 py-3 lg:py-2.5 rounded-lg
            text-sm transition-colors
            ${
              isActive
                ? "bg-white/10 text-white font-semibold"
                : "text-gray-400 hover:text-white hover:bg-white/5"
            }`}
        >
          <Icon size={17} className="shrink-0" />
          <span className="hidden lg:inline">{item.name}</span>
        </Link>
      );
    });
  };

  return (
    <aside
      className="w-16 md:w-18 lg:w-56
        h-screen shrink-0
        bg-[#111116] border-r border-white/10
        flex flex-col text-white"
    >
      {/* Logo */}
      <Link
        href="/"
        aria-label="StreamX Home"
        className="h-14 px-2 lg:px-5
          flex items-center justify-center lg:justify-start
          gap-2 border-b border-white/10 shrink-0"
      >
        <div className="bg-[#e11d48] p-1.5 rounded-lg shrink-0">
          <Play size={17} fill="white" />
        </div>

        <span className="hidden lg:inline text-xl font-bold tracking-tight">
          StreamX
        </span>
      </Link>

      {/* Main Navigation */}
      <nav className="flex-1 min-h-0 overflow-y-auto px-2 lg:px-3 py-5">
        <div className="space-y-1">{renderNavigation(navigation)}</div>
      </nav>

      {/* Premium Card */}
      <div className="shrink-0">
        <PremiumCard />
      </div>

      {/* Bottom Navigation */}
      <div className="mt-auto shrink-0 px-2 lg:px-3 pb-5">
        <div className="border-t border-white/10 mb-4" />
        <div className="space-y-1">{renderNavigation(secondaryNavigation)}</div>
      </div>
    </aside>
  );
}
