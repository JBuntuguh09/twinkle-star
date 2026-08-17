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
  Menu,
  X,
  CircleDollarSign,
  TrendingUp,
  CalendarDays,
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
import { StatCard } from "../page";
import { useDashboardTheme } from "@/components/dashboard/dashboardTheme";



export default function SchoolManagementDashboard() {
  //const [darkMode, setDarkMode] = useState(true);
  const {darkMode} = useDashboardTheme()
  const [mobileOpen, setMobileOpen] = useState(false);

  const stats = [
    {
      label: "Students",
      value: "1,284",
      change: "+8.2%",
      note: "vs last term",
      icon: Users,
    },
    {
      label: "Attendance Today",
      value: "94.6%",
      change: "+1.3%",
      note: "school-wide",
      icon: ClipboardCheck,
    },
    {
      label: "Revenue",
      value: "GHS 124k",
      change: "+12.4%",
      note: "this month",
      icon: CircleDollarSign,
    },
    {
      label: "Admissions",
      value: "176",
      change: "+6.1%",
      note: "new applicants",
      icon: GraduationCap,
    },
  ];

  const performanceData = useMemo(
    () => [
      { month: "Jan", attendance: 88, fees: 62 },
      { month: "Feb", attendance: 90, fees: 68 },
      { month: "Mar", attendance: 91, fees: 74 },
      { month: "Apr", attendance: 93, fees: 79 },
      { month: "May", attendance: 92, fees: 84 },
      { month: "Jun", attendance: 95, fees: 90 },
    ],
    []
  );

  const academicData = useMemo(
    () => [
      { name: "Lower Primary", passRate: 82 },
      { name: "Upper Primary", passRate: 88 },
      { name: "JHS 1", passRate: 76 },
      { name: "JHS 2", passRate: 84 },
      { name: "JHS 3", passRate: 91 },
    ],
    []
  );

  const notices = [
    {
      title: "Mid-Term Exams Start Monday",
      detail: "Teachers are to upload continuous assessment scores before Friday, 4:00 PM.",
      time: "Today",
    },
    {
      title: "PTA Meeting Reminder",
      detail: "The scheduled meeting will hold at the assembly hall at 10:00 AM.",
      time: "Tomorrow",
    },
    {
      title: "Fee Payment Follow-up",
      detail: "Finance office should contact parents with outstanding balances this week.",
      time: "This Week",
    },
  ];

  const classes = [
    { name: "JHS 1A", teacher: "Mrs. Mensah", students: 34, room: "Block B1", status: "Active" },
    { name: "JHS 2B", teacher: "Mr. Owusu", students: 31, room: "Block C2", status: "Active" },
    { name: "Primary 6", teacher: "Ms. Boateng", students: 29, room: "Block A3", status: "Active" },
    { name: "KG 2", teacher: "Madam Serwaa", students: 26, room: "Block D1", status: "Active" },
  ];

  const tasks = [
    "Approve new admission applications",
    "Review attendance exceptions",
    "Publish continuous assessment scores",
    "Verify transport fee payments",
  ];

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode
          ? "bg-slate-950 text-white"
          : "bg-slate-100 text-slate-900"
      }`}
    >
     

      <main >
        <div className="min-h-screen p-5 md:p-8">
          {/* <Header
            darkMode={darkMode}
            setDarkMode={setDarkMode}
            setMobileOpen={setMobileOpen}
          /> */}

          <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">
            {stats.map((item) => (
              <StatCard key={item.label} item={item} darkMode={darkMode} />
            ))}
          </section>

          <section className="mb-8 grid grid-cols-1 gap-6 xl:grid-cols-[1.5fr_1fr]">
            <div
              className={`rounded-3xl border p-6 shadow-sm ${
                darkMode
                  ? "border-white/10 bg-white/5"
                  : "border-slate-200 bg-white"
              }`}
            >
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold">Attendance & Fee Collection</h3>
                  <p className={`mt-1 text-sm ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
                    Monthly school operations trend.
                  </p>
                </div>
                <div className="flex items-center gap-2 rounded-2xl bg-indigo-600/10 px-3 py-2 text-sm font-medium text-indigo-500">
                  <TrendingUp className="h-4 w-4" />
                  Improving
                </div>
              </div>

              <div className="h-[320px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={performanceData}>
                    <defs>
                      <linearGradient id="attendanceGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? "rgba(255,255,255,0.08)" : "#e2e8f0"} />
                    <XAxis dataKey="month" stroke={darkMode ? "#94a3b8" : "#64748b"} />
                    <YAxis stroke={darkMode ? "#94a3b8" : "#64748b"} />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="attendance"
                      stroke="#6366f1"
                      fill="url(#attendanceGradient)"
                      strokeWidth={3}
                    />
                    <Area
                      type="monotone"
                      dataKey="fees"
                      stroke="#22c55e"
                      fillOpacity={0}
                      strokeWidth={3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div
              className={`rounded-3xl border p-6 shadow-sm ${
                darkMode
                  ? "border-white/10 bg-white/5"
                  : "border-slate-200 bg-white"
              }`}
            >
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold">Academic Performance</h3>
                  <p className={`mt-1 text-sm ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
                    Pass rate by level.
                  </p>
                </div>
                <CalendarDays className="h-5 w-5 text-indigo-500" />
              </div>

              <div className="h-[320px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={academicData}>
                    <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? "rgba(255,255,255,0.08)" : "#e2e8f0"} />
                    <XAxis dataKey="name" stroke={darkMode ? "#94a3b8" : "#64748b"} />
                    <YAxis stroke={darkMode ? "#94a3b8" : "#64748b"} />
                    <Tooltip />
                    <Bar dataKey="passRate" fill="#8b5cf6" radius={[10, 10, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>

          <section className="grid grid-cols-1 gap-6 2xl:grid-cols-[1.3fr_0.9fr_0.9fr]">
            <div
              className={`rounded-3xl border p-6 shadow-sm ${
                darkMode
                  ? "border-white/10 bg-white/5"
                  : "border-slate-200 bg-white"
              }`}
            >
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold">Class Overview</h3>
                  <p className={`text-sm ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
                    Live summary of active classes and assigned teachers.
                  </p>
                </div>
                <button className="rounded-2xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white">
                  View All
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[620px] border-separate border-spacing-y-3 text-left">
                  <thead>
                    <tr className={`text-sm ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
                      <th className="pb-2 font-medium">Class</th>
                      <th className="pb-2 font-medium">Teacher</th>
                      <th className="pb-2 font-medium">Students</th>
                      <th className="pb-2 font-medium">Room</th>
                      <th className="pb-2 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {classes.map((item) => (
                      <tr
                        key={item.name}
                        className={`${
                          darkMode ? "bg-white/5" : "bg-slate-50"
                        } text-sm`}
                      >
                        <td className="rounded-l-2xl px-4 py-4 font-semibold">{item.name}</td>
                        <td className="px-4 py-4">{item.teacher}</td>
                        <td className="px-4 py-4">{item.students}</td>
                        <td className="px-4 py-4">{item.room}</td>
                        <td className="rounded-r-2xl px-4 py-4">
                          <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-500">
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-6">
              <div
                className={`rounded-3xl border p-6 shadow-sm ${
                  darkMode
                    ? "border-white/10 bg-white/5"
                    : "border-slate-200 bg-white"
                }`}
              >
                <h3 className="text-xl font-bold">Notice Board</h3>
                <p className={`mt-1 text-sm ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
                  Latest school updates and reminders.
                </p>

                <div className="mt-5 space-y-4">
                  {notices.map((notice) => (
                    <div
                      key={notice.title}
                      className={`rounded-2xl p-4 ${darkMode ? "bg-white/5" : "bg-slate-50"}`}
                    >
                      <div className="mb-2 flex items-center justify-between gap-3">
                        <h4 className="text-sm font-semibold">{notice.title}</h4>
                        <span className={`text-xs font-medium ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
                          {notice.time}
                        </span>
                      </div>
                      <p className={`text-sm leading-6 ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
                        {notice.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div
                className={`rounded-3xl border p-6 shadow-sm ${
                  darkMode
                    ? "border-white/10 bg-white/5"
                    : "border-slate-200 bg-white"
                }`}
              >
                <h3 className="text-xl font-bold">Tasks Requiring Attention</h3>
                <p className={`mt-1 text-sm ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
                  Quick actions for administrators.
                </p>

                <div className="mt-5 grid gap-3">
                  {tasks.map((task) => (
                    <div
                      key={task}
                      className={`flex items-center justify-between rounded-2xl px-4 py-4 ${
                        darkMode ? "bg-white/5" : "bg-slate-50"
                      }`}
                    >
                      <p className="text-sm font-medium">{task}</p>
                      <button className="rounded-xl bg-indigo-600 px-3 py-2 text-xs font-semibold text-white">
                        Open
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}