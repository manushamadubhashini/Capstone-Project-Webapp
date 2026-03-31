"use client";

import { useEffect, useState } from "react";
import {
  Users,
  BookOpen,
  GraduationCap,
  ArrowRight,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { studentApi, programApi, enrollmentApi } from "@/lib/api";
import type { Student, Program, Enrollment } from "@/types";

// SVG Cartoon Mascot — graduation student
function CartoonMascot() {
  return (
    <svg
      viewBox="0 0 220 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
    >
      {/* Floating decorative orbs */}
      <circle cx="30" cy="60" r="10" fill="#A78BFA" opacity="0.7" />
      <circle cx="190" cy="40" r="7" fill="#34D399" opacity="0.8" />
      <circle cx="200" cy="120" r="5" fill="#F472B6" opacity="0.7" />
      <circle cx="20" cy="160" r="6" fill="#FBBF24" opacity="0.7" />

      {/* Mortarboard hat */}
      <rect x="68" y="55" width="84" height="10" rx="3" fill="#2D1B69" />
      <polygon points="110,30 68,58 152,58" fill="#1E0E4B" />
      <rect x="147" y="56" width="3" height="20" rx="1.5" fill="#4C1D95" />
      <circle cx="149" cy="77" r="5" fill="#F59E0B" />

      {/* Head */}
      <ellipse cx="110" cy="100" rx="40" ry="42" fill="#FBBF24" />
      {/* Face shading */}
      <ellipse cx="110" cy="108" rx="38" ry="34" fill="#FCD34D" />

      {/* Eyes */}
      <ellipse cx="95" cy="97" rx="7" ry="8" fill="white" />
      <ellipse cx="125" cy="97" rx="7" ry="8" fill="white" />
      <circle cx="97" cy="99" r="4.5" fill="#1E0E4B" />
      <circle cx="127" cy="99" r="4.5" fill="#1E0E4B" />
      {/* Shine */}
      <circle cx="99" cy="97" r="1.5" fill="white" />
      <circle cx="129" cy="97" r="1.5" fill="white" />

      {/* Eyebrows */}
      <path d="M89 89 Q95 85 101 89" stroke="#92400E" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M119 89 Q125 85 131 89" stroke="#92400E" strokeWidth="2" strokeLinecap="round" fill="none" />

      {/* Smile */}
      <path d="M97 112 Q110 124 123 112" stroke="#92400E" strokeWidth="2.5" strokeLinecap="round" fill="none" />

      {/* Rosy cheeks */}
      <ellipse cx="87" cy="111" rx="8" ry="5" fill="#FCA5A5" opacity="0.5" />
      <ellipse cx="133" cy="111" rx="8" ry="5" fill="#FCA5A5" opacity="0.5" />

      {/* Neck */}
      <rect x="100" y="138" width="20" height="14" rx="4" fill="#FCD34D" />

      {/* Body / shirt */}
      <path d="M65 185 Q68 155 90 150 L110 155 L130 150 Q152 155 155 185 L155 230 Q130 240 110 240 Q90 240 65 230 Z" fill="#7C3AED" />

      {/* Collar / shirt detail */}
      <path d="M97 150 L110 170 L123 150" fill="white" opacity="0.9" />

      {/* Left arm holding book */}
      <path d="M65 165 Q40 170 35 195 Q38 210 55 215" stroke="#7C3AED" strokeWidth="18" strokeLinecap="round" fill="none" />
      <path d="M55 215 Q65 218 65 225" stroke="#7C3AED" strokeWidth="14" strokeLinecap="round" fill="none" />
      {/* Book */}
      <rect x="22" y="200" width="38" height="28" rx="3" fill="#3B82F6" />
      <rect x="24" y="200" width="4" height="28" rx="2" fill="#1D4ED8" />
      <line x1="30" y1="207" x2="55" y2="207" stroke="white" strokeWidth="1.5" opacity="0.7" />
      <line x1="30" y1="212" x2="55" y2="212" stroke="white" strokeWidth="1.5" opacity="0.7" />
      <line x1="30" y1="217" x2="50" y2="217" stroke="white" strokeWidth="1.5" opacity="0.7" />

      {/* Right arm raised */}
      <path d="M155 165 Q178 155 185 140 Q188 130 180 122" stroke="#7C3AED" strokeWidth="18" strokeLinecap="round" fill="none" />
      {/* Hand */}
      <circle cx="180" cy="119" r="10" fill="#FCD34D" />
      {/* Star / sparkle in hand */}
      <path d="M180 110 L182 116 L188 116 L183 120 L185 126 L180 122 L175 126 L177 120 L172 116 L178 116 Z" fill="#F59E0B" />

      {/* Legs */}
      <rect x="87" y="228" width="18" height="36" rx="8" fill="#4C1D95" />
      <rect x="115" y="228" width="18" height="36" rx="8" fill="#4C1D95" />

      {/* Shoes */}
      <ellipse cx="96" cy="264" rx="14" ry="8" fill="#1E0E4B" />
      <ellipse cx="124" cy="264" rx="14" ry="8" fill="#1E0E4B" />

      {/* Backpack on back (right side) */}
      <rect x="145" y="158" width="28" height="36" rx="6" fill="#6D28D9" />
      <rect x="148" y="162" width="22" height="28" rx="4" fill="#7C3AED" />
      <rect x="155" y="178" width="8" height="6" rx="3" fill="#A78BFA" />

      {/* Diploma scroll in left hand */}
      <rect x="57" y="215" width="22" height="14" rx="3" fill="#FEF3C7" />
      <line x1="62" y1="220" x2="74" y2="220" stroke="#D97706" strokeWidth="1" />
      <line x1="62" y1="224" x2="72" y2="224" stroke="#D97706" strokeWidth="1" />
    </svg>
  );
}

interface Stats {
  students: number;
  programs: number;
  enrollments: number;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [recentEnrollments, setRecentEnrollments] = useState<Enrollment[]>([]);
  const [programs, setPrograms] = useState<Program[]>([]);
  const [loading, setLoading] = useState(true);

  const today = new Date().toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  useEffect(() => {
    async function load() {
      try {
        const [students, progs, enrollments] = await Promise.all([
          studentApi.getAll(),
          programApi.getAll(),
          enrollmentApi.getAll(),
        ]);
        setStats({
          students: students.length,
          programs: progs.length,
          enrollments: enrollments.length,
        });
        setRecentEnrollments(enrollments.slice(-5).reverse());
        setPrograms(progs);
      } catch {
        // silently handle – services may not be running locally
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div
        className="relative rounded-3xl overflow-hidden p-8 min-h-[200px] flex items-center"
        style={{
          background: "linear-gradient(135deg, #7C3AED 0%, #6D28D9 50%, #4C1D95 100%)",
        }}
      >
        {/* Decorative circles */}
        <div
          className="absolute top-4 right-60 h-16 w-16 rounded-full opacity-30"
          style={{ background: "rgba(255,255,255,0.3)" }}
        />
        <div
          className="absolute bottom-4 left-40 h-8 w-8 rounded-full opacity-20"
          style={{ background: "rgba(255,255,255,0.5)" }}
        />
        <div
          className="absolute top-8 left-1/3 h-4 w-4 rounded-full opacity-40"
          style={{ background: "#34D399" }}
        />
        <div
          className="absolute bottom-8 right-80 h-5 w-5 rounded-full opacity-50"
          style={{ background: "#F472B6" }}
        />

        {/* Text content */}
        <div className="z-10 flex-1">
          <p className="text-purple-200 text-sm mb-3">{today}</p>
          <h2 className="text-white text-3xl font-bold mb-2">
            Welcome back, Admin! 👋
          </h2>
          <p className="text-purple-200 text-base">
            Always stay updated in your campus portal
          </p>
        </div>

        {/* Cartoon Mascot */}
        <div
          className="absolute right-0 bottom-0 h-64 w-56 z-10 select-none"
          aria-hidden="true"
        >
          <CartoonMascot />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            label: "Total Students",
            value: stats?.students ?? 0,
            icon: Users,
            color: "#3B82F6",
            bg: "rgba(59,130,246,0.1)",
            href: "/students",
          },
          {
            label: "Total Programs",
            value: stats?.programs ?? 0,
            icon: BookOpen,
            color: "#10B981",
            bg: "rgba(16,185,129,0.1)",
            href: "/programs",
          },
          {
            label: "Total Enrollments",
            value: stats?.enrollments ?? 0,
            icon: GraduationCap,
            color: "#7C3AED",
            bg: "rgba(124,58,237,0.1)",
            href: "/enrollments",
          },
        ].map(({ label, value, icon: Icon, color, bg, href }) => (
          <Link key={label} href={href}>
            <div
              className="rounded-2xl bg-white p-5 flex items-center justify-between cursor-pointer hover:shadow-lg transition-all duration-200 group border"
              style={{ borderColor: "rgba(124,58,237,0.08)" }}
            >
              <div>
                <p className="text-sm text-gray-500 mb-1">{label}</p>
                {loading ? (
                  <Skeleton className="h-8 w-16 mt-1" />
                ) : (
                  <p className="text-3xl font-bold text-gray-800">{value}</p>
                )}
              </div>
              <div
                className="h-14 w-14 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform"
                style={{ background: bg }}
              >
                <Icon className="h-7 w-7" style={{ color }} />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        {/* Recent Enrollments */}
        <div className="lg:col-span-3">
          <div
            className="rounded-2xl bg-white p-5 border"
            style={{ borderColor: "rgba(124,58,237,0.08)" }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-800">Recent Enrollments</h3>
              <Link href="/enrollments">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-purple-600 hover:text-purple-700 hover:bg-purple-50 gap-1 text-xs"
                >
                  See all <ArrowRight className="h-3 w-3" />
                </Button>
              </Link>
            </div>
            <div className="space-y-3">
              {loading
                ? Array.from({ length: 4 }).map((_, i) => (
                    <Skeleton key={i} className="h-14 w-full rounded-xl" />
                  ))
                : recentEnrollments.length === 0
                ? (
                  <p className="text-sm text-gray-400 text-center py-8">
                    No enrollments yet
                  </p>
                )
                : recentEnrollments.map((e) => (
                    <div
                      key={e.id}
                      className="flex items-center justify-between rounded-xl p-3 transition-colors hover:bg-purple-50"
                      style={{ background: "rgba(124,58,237,0.04)" }}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="h-9 w-9 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                          style={{
                            background:
                              "linear-gradient(135deg, #7C3AED, #5B21B6)",
                          }}
                        >
                          {(e.student?.name ?? e.studentId)
                            .split(" ")
                            .map((w: string) => w[0])
                            .join("")
                            .toUpperCase()
                            .slice(0, 2)}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-800">
                            {e.student?.name ?? e.studentId}
                          </p>
                          <p className="text-xs text-gray-500">
                            Program: {e.programId}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge
                          variant="secondary"
                          className="text-xs bg-purple-100 text-purple-700 hover:bg-purple-100"
                        >
                          #{e.id}
                        </Badge>
                        <p className="text-xs text-gray-400 mt-1">{e.date}</p>
                      </div>
                    </div>
                  ))}
            </div>
          </div>
        </div>

        {/* Programs overview */}
        <div className="lg:col-span-2">
          <div
            className="rounded-2xl bg-white p-5 border h-full"
            style={{ borderColor: "rgba(124,58,237,0.08)" }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-800">Programs</h3>
              <Link href="/programs">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-purple-600 hover:text-purple-700 hover:bg-purple-50 gap-1 text-xs"
                >
                  Manage <ArrowRight className="h-3 w-3" />
                </Button>
              </Link>
            </div>
            <div className="space-y-2">
              {loading
                ? Array.from({ length: 4 }).map((_, i) => (
                    <Skeleton key={i} className="h-12 w-full rounded-xl" />
                  ))
                : programs.length === 0
                ? (
                  <p className="text-sm text-gray-400 text-center py-8">
                    No programs yet
                  </p>
                )
                : programs.slice(0, 5).map((p) => (
                    <div
                      key={p.programId}
                      className="flex items-center justify-between rounded-xl p-3 transition-colors hover:bg-purple-50"
                      style={{ background: "rgba(124,58,237,0.04)" }}
                    >
                      <p className="text-sm text-gray-700 font-medium truncate mr-2">
                        {p.description}
                      </p>
                      <Badge
                        className="bg-purple-100 text-purple-700 hover:bg-purple-100 shrink-0 font-mono text-xs"
                      >
                        {p.programId}
                      </Badge>
                    </div>
                  ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div
        className="rounded-2xl bg-white p-5 border"
        style={{ borderColor: "rgba(124,58,237,0.08)" }}
      >
        <h3 className="font-semibold text-gray-800 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            {
              href: "/students?action=new",
              icon: Users,
              label: "Add New Student",
              color: "#3B82F6",
              bg: "rgba(59,130,246,0.08)",
            },
            {
              href: "/programs?action=new",
              icon: BookOpen,
              label: "Add New Program",
              color: "#10B981",
              bg: "rgba(16,185,129,0.08)",
            },
            {
              href: "/enrollments?action=new",
              icon: GraduationCap,
              label: "New Enrollment",
              color: "#7C3AED",
              bg: "rgba(124,58,237,0.08)",
            },
          ].map(({ href, icon: Icon, label, color, bg }) => (
            <Link key={href} href={href}>
              <div
                className="flex items-center gap-3 rounded-xl px-4 py-3 cursor-pointer hover:shadow-md transition-all duration-200 border font-medium text-sm text-gray-700 hover:text-gray-900"
                style={{ background: bg, borderColor: "rgba(0,0,0,0.05)" }}
              >
                <Icon className="h-5 w-5 shrink-0" style={{ color }} />
                {label}
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div
        className="flex flex-col items-end gap-2 pt-4 pb-2"
        style={{ borderTop: "1px solid rgba(124,58,237,0.1)" }}
      >
        <Image
          src="/ijse-eca.jpg"
          alt="ECA Logo"
          width={64}
          height={64}
          className="rounded-xl object-contain"
        />
        <div className="text-right space-y-0.5">
          <p className="text-sm font-medium text-gray-600">Capstone Project</p>
          <p className="text-xs text-gray-400">
            &copy; Enterprise Cloud Architecture (ECA), HDSE @ IJSE.
          </p>
        </div>
      </div>
    </div>
  );
}
