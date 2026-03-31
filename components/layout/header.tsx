"use client";

import { usePathname } from "next/navigation";
import { Menu, Bell, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSidebar } from "./sidebar-context";

const titles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/students": "Manage Students",
  "/programs": "Manage Programs",
  "/enrollments": "Manage Enrollments",
};

function getTitle(pathname: string) {
  for (const [key, val] of Object.entries(titles)) {
    if (pathname === key || pathname.startsWith(key + "/")) return val;
  }
  return "Campus Portal";
}

export function Header() {
  const pathname = usePathname();
  const title = getTitle(pathname);
  const { toggle } = useSidebar();

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b bg-white/80 backdrop-blur-md px-4 shadow-sm sm:px-6"
      style={{ borderBottomColor: "rgba(124, 58, 237, 0.1)" }}
    >
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden text-purple-600 hover:bg-purple-50"
          onClick={toggle}
          aria-label="Toggle menu"
        >
          <Menu className="h-5 w-5" />
        </Button>

        {/* Search bar */}
        <div className="hidden sm:flex items-center gap-2 rounded-full px-4 py-2 w-56"
          style={{ background: "oklch(0.95 0.02 290)" }}
        >
          <Search className="h-4 w-4 text-purple-400" />
          <span className="text-sm text-purple-400">Search...</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Notification bell */}
        <button
          className="relative h-9 w-9 rounded-full flex items-center justify-center transition-colors"
          style={{ background: "oklch(0.95 0.02 290)" }}
        >
          <Bell className="h-4 w-4 text-purple-600" />
          <span
            className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full"
            style={{ background: "#7C3AED" }}
          />
        </button>

        {/* User info */}
        <div className="flex items-center gap-2">
          <div
            className="h-9 w-9 rounded-full flex items-center justify-center text-white text-sm font-bold shadow"
            style={{ background: "linear-gradient(135deg, #7C3AED, #5B21B6)" }}
          >
            A
          </div>
          <div className="hidden sm:block leading-tight">
            <p className="text-sm font-semibold text-gray-800">Admin</p>
            <p className="text-xs text-purple-500">{title}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
