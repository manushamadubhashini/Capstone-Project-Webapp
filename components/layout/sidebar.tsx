"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  GraduationCap,
} from "lucide-react";
import { useSidebar } from "./sidebar-context";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Students", href: "/students", icon: Users },
  { label: "Programs", href: "/programs", icon: BookOpen },
  { label: "Enrollments", href: "/enrollments", icon: GraduationCap },
];

export function Sidebar() {
  const pathname = usePathname();
  const { open, close } = useSidebar();

  return (
    <>
      {/* Mobile backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={close}
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 flex flex-col transition-transform duration-300",
          "lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
        style={{
          background: "linear-gradient(180deg, #7C3AED 0%, #6D28D9 50%, #5B21B6 100%)",
        }}
      >
        {/* Brand / Logo */}
        <div className="flex flex-col items-center px-6 pt-8 pb-6">
          <div
            className="flex h-20 w-20 items-center justify-center rounded-2xl mb-4 overflow-hidden shadow-lg"
            style={{ background: "rgba(255,255,255,0.2)" }}
          >
            <Image
              src="/ijse-eca.jpg"
              alt="IJSE ECA Logo"
              width={72}
              height={72}
              className="object-cover rounded-xl"
            />
          </div>
          <p className="text-white text-base font-bold tracking-wide">Campus Portal</p>
          <p className="text-purple-200 text-xs mt-0.5">Management System</p>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-4 py-2 space-y-1">
          {navItems.map(({ label, href, icon: Icon }) => {
            const active = pathname === href || pathname.startsWith(href + "/");
            return (
              <Link
                key={href}
                href={href}
                onClick={close}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200",
                  active
                    ? "bg-white text-purple-700 shadow-md"
                    : "text-purple-100 hover:bg-white/20 hover:text-white"
                )}
              >
                <Icon className="h-5 w-5 shrink-0" />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="px-6 py-5 mt-auto" style={{ borderTop: "1px solid rgba(255,255,255,0.15)" }}>
          <p className="text-purple-200 text-xs font-medium">Capstone Project</p>
          <p className="text-purple-300 text-xs mt-0.5">Enterprise Cloud Architecture</p>
          <p className="text-purple-300 text-xs">ECA, HDSE @ IJSE</p>
        </div>
      </aside>
    </>
  );
}
