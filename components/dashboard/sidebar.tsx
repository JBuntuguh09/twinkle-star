"use client"

import { useMemo, useState } from "react";
import {
  LayoutDashboard,
  Users,
  UserSquare2,
  GraduationCap,
  ClipboardCheck,
  Wallet,
  Bus,
  Library,
  Settings,
  Bell,
  Search,
  Moon,
  Sun,
  ChevronDown,
  TrendingUp,
  CalendarDays,
  CircleDollarSign,
  BookOpen,
  Menu,
  X,
  HouseIcon,
  School2Icon,
} from "lucide-react";
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
} from "recharts";
import { useRouter } from "next/navigation";

export default function Sidebar({
  darkMode,
  mobileOpen,
  setMobileOpen,
}: {
  darkMode: boolean;
  mobileOpen: boolean;
  setMobileOpen: (value: boolean) => void;
}) {
    const router = useRouter()
  const navItems = [
    { label: "Dashboard", icon: LayoutDashboard, active: true },
    { label: "Students", icon: Users },
    { label: "Teachers", icon: UserSquare2 },
    { label: "Guardians", icon: UserSquare2 },
    { label: "Classrooms", icon: HouseIcon },
    { label: "Subjects", icon: School2Icon },
    { label: "Admissions", icon: GraduationCap },
    { label: "Academics", icon: BookOpen },
    { label: "Attendance", icon: ClipboardCheck },
    { label: "Finance", icon: Wallet },
    { label: "Transport", icon: Bus },
    { label: "Library", icon: Library },
    { label: "Settings", icon: Settings },
  ];

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 h-screen w-[280px] -translate-x-full border-r transition duration-300 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : ""
        } ${
          darkMode
            ? "border-white/10 bg-slate-950 text-white"
            : "border-slate-200 bg-white text-slate-900"
        }`}
      >
        <div className="flex h-full flex-col p-5">
          <div className="mb-8 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-lg font-bold text-white shadow-lg shadow-indigo-500/30">
                TS
              </div>
              <div>
                <h1 className="text-base font-bold">Twinkle Star School</h1>
                <p
                  className={`text-xs ${
                    darkMode ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  School Management
                </p>
              </div>
            </div>

            <button
              className="rounded-xl p-2 lg:hidden"
              onClick={() => setMobileOpen(false)}
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div
            className={`mb-6 rounded-3xl border p-4 ${
              darkMode
                ? "border-white/10 bg-white/5"
                : "border-slate-200 bg-slate-50"
            }`}
          >
            <p className="text-xs uppercase tracking-[0.2em] text-indigo-500">
              Active Term
            </p>
            <h2 className="mt-2 text-lg font-semibold">Term 2 • 2025/2026</h2>
            <p className={`mt-1 text-sm ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
              Mid-term activities ongoing
            </p>
          </div>

          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                onClick={()=>{
                    router.push(`/${item.label.toLocaleLowerCase()}`)
                }}
                  key={item.label}
                  className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-medium transition ${
                    item.active
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/25"
                      : darkMode
                      ? "text-slate-300 hover:bg-white/5"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div
            className={`mt-auto rounded-3xl border p-4 ${
              darkMode
                ? "border-white/10 bg-gradient-to-br from-indigo-500/20 to-cyan-500/10"
                : "border-slate-200 bg-gradient-to-br from-indigo-50 to-cyan-50"
            }`}
          >
            <p className="text-sm font-semibold">System Summary</p>
            <p className={`mt-2 text-xs leading-5 ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
              Attendance is up this week and fee collection performance is above target.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}

export function Header({
  darkMode,
  setDarkMode,
  setMobileOpen,
}: {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
  setMobileOpen: (value: boolean) => void;
}) {
  return (
    <header className="mb-8 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
      <div className="flex items-start gap-3">
        <button
          className={`rounded-2xl border p-3 lg:hidden ${
            darkMode
              ? "border-white/10 bg-white/5 text-white"
              : "border-slate-200 bg-white text-slate-900"
          }`}
          onClick={() => setMobileOpen(true)}
        >
          <Menu className="h-5 w-5" />
        </button>

        <div>
          <p className="text-sm font-medium text-indigo-500">Welcome back, Admin</p>
          <h2 className="text-3xl font-bold tracking-tight">School Dashboard</h2>
          <p className={`mt-1 text-sm ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
            Monitor student performance, attendance, finance, and school operations.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div
          className={`flex items-center gap-3 rounded-2xl border px-4 py-3 ${
            darkMode
              ? "border-white/10 bg-white/5"
              : "border-slate-200 bg-white"
          }`}
        >
          <Search className={`h-4 w-4 ${darkMode ? "text-slate-400" : "text-slate-500"}`} />
          <input
            placeholder="Search students, teachers, classes..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400 sm:w-72"
          />
        </div>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`rounded-2xl border p-3 transition ${
            darkMode
              ? "border-white/10 bg-white/5 text-yellow-300"
              : "border-slate-200 bg-white text-slate-700"
          }`}
        >
          {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>

        <button
          className={`relative rounded-2xl border p-3 ${
            darkMode
              ? "border-white/10 bg-white/5 text-white"
              : "border-slate-200 bg-white text-slate-700"
          }`}
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-rose-500" />
        </button>

        <div
          className={`flex items-center gap-3 rounded-2xl border px-4 py-2.5 ${
            darkMode
              ? "border-white/10 bg-white/5"
              : "border-slate-200 bg-white"
          }`}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
            JB
          </div>
          <div>
            <p className="text-sm font-semibold">Jonathan B.</p>
            <p className={`text-xs ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
              School Admin
            </p>
          </div>
          <ChevronDown className={`h-4 w-4 ${darkMode ? "text-slate-400" : "text-slate-500"}`} />
        </div>
      </div>
    </header>
  );
}