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

export default function Header({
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