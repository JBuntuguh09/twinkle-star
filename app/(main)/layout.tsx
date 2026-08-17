"use client"
import { useState } from "react";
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
  Menu,
  X,
} from "lucide-react";
import Sidebar from "@/components/dashboard/sidebar";
import Header from "@/components/dashboard/header";
import { DashboardThemeContext } from "@/components/dashboard/dashboardTheme";

// ===================== SIDEBAR =====================
export function Sidebars({ darkMode, mobileOpen, setMobileOpen }: any) {
  const navItems = [
    { label: "Dashboard", icon: LayoutDashboard },
    { label: "Students", icon: Users },
    { label: "Teachers", icon: UserSquare2 },
    { label: "Admissions", icon: GraduationCap },
    { label: "Academics", icon: GraduationCap },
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
        className={`fixed left-0 top-0 z-50 h-screen w-[280px] -translate-x-full border-r transition lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : ""
        } ${
          darkMode
            ? "border-white/10 bg-slate-950 text-white"
            : "border-slate-200 bg-white"
        }`}
      >
        <div className="p-5">
          <div className="mb-8 flex items-center justify-between">
            <h1 className="font-bold">Twinkle Star School</h1>
            <button className="lg:hidden" onClick={() => setMobileOpen(false)}>
              <X />
            </button>
          </div>

          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm hover:bg-indigo-600 hover:text-white"
                >
                  <Icon className="h-5 w-5" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
}

// ===================== HEADER =====================
export function Headers({ darkMode, setDarkMode, setMobileOpen }: any) {
  return (
    <header className="mb-6 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button className="lg:hidden" onClick={() => setMobileOpen(true)}>
          <Menu />
        </button>
        <h2 className="text-xl font-bold">Dashboard</h2>
      </div>

      <div className="flex items-center gap-4">
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? <Sun /> : <Moon />}
        </button>
        <Bell />
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-indigo-600" />
          <ChevronDown />
        </div>
      </div>
    </header>
  );
}

// ===================== LAYOUT =====================
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [darkMode, setDarkMode] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <DashboardThemeContext.Provider value={{darkMode, setDarkMode}}>
        <div
      className={`min-h-screen ${
        darkMode ? "bg-slate-950 text-white" : "bg-slate-100 text-black"
      }`}
    >
      <Sidebar
        darkMode={darkMode}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <main className="lg:ml-70 p-6">
        <Header
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          setMobileOpen={setMobileOpen}
        />

        {children}
      </main>
    </div>
    </DashboardThemeContext.Provider>
  );
}

// ===================== DASHBOARD PAGE =====================
export function DashboardPage() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {["Students", "Teachers", "Revenue", "Attendance"].map((item) => (
        <div
          key={item}
          className="rounded-2xl bg-white p-6 shadow dark:bg-white/5"
        >
          <p className="text-sm text-gray-500">{item}</p>
          <h3 className="text-2xl font-bold mt-2">1,234</h3>
        </div>
      ))}
    </div>
  );
}
