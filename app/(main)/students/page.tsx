"use client";

import { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  ClipboardCheck,
  GraduationCap,
  CalendarDays,
  CircleDollarSign,
  TrendingUp,
  Clock3,
  BadgeCheck,
  Filter,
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
import { ApiResponse, Classroom, Student } from "@/components/utils/Interfaces";
import useRequests from "@/components/utils/UseRequests";
import { useRouter } from "next/navigation";

export default function StudentDashboard() {
  const { darkMode } = useDashboardTheme();
  const { httpAuthGetAsync } = useRequests();
  const navigate = useRouter()

  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [data, setData] = useState<ApiResponse<Student[]>>();
  //const [teachers, setTeachers] = useState<ApiResponse<Teacher[]>>();
  const [classrooms, setClassrooms] = useState<ApiResponse<Classroom[]>>();
 // const [subjects, setSubjects] = useState<ApiResponse<Subject[]>>();


 const fetchData = async () => {
    try {
      setLoading(true);
      const response: ApiResponse<Student[]> = await httpAuthGetAsync("students");
      setData(response);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, [])
  
  const [filters, setFilters] = useState({
    term: "Second Term",
    startDate: "",
    endDate: "",
    classroom: "JHS 2B",
    teacher: "All Teachers",
    status: "All Status",
  });

  const stats = [
    {
      label: "Attendance",
      value: "96.2%",
      change: "+2.1%",
      note: "this term",
      icon: ClipboardCheck,
    },
    {
      label: "Average Score",
      value: "84%",
      change: "+4.3%",
      note: "across subjects",
      icon: GraduationCap,
    },
    {
      label: "Outstanding Fees",
      value: "GHS 450",
      change: "-12%",
      note: "balance remaining",
      icon: CircleDollarSign,
    },
    {
      label: "Assignments",
      value: "7",
      change: "+2",
      note: "due this week",
      icon: BookOpen,
    },
  ];

  const performanceData = useMemo(
    () => [
      { month: "Jan", score: 72, attendance: 88 },
      { month: "Feb", score: 76, attendance: 91 },
      { month: "Mar", score: 79, attendance: 93 },
      { month: "Apr", score: 81, attendance: 95 },
      { month: "May", score: 84, attendance: 96 },
      { month: "Jun", score: 87, attendance: 97 },
    ],
    []
  );

  const subjectData = useMemo(
    () => [
      { name: "Math", score: 88 },
      { name: "English", score: 81 },
      { name: "Science", score: 86 },
      { name: "Social", score: 78 },
      { name: "ICT", score: 90 },
    ],
    []
  );

  const timetable = [
    {
      subject: "Mathematics",
      teacher: "Mr. Owusu",
      time: "8:00 AM - 9:00 AM",
      room: "Block B1",
      status: "Next",
      classroom: "JHS 2B",
    },
    {
      subject: "Integrated Science",
      teacher: "Mrs. Mensah",
      time: "9:15 AM - 10:15 AM",
      room: "Lab 1",
      status: "Upcoming",
      classroom: "JHS 2B",
    },
    {
      subject: "English Language",
      teacher: "Ms. Boateng",
      time: "10:45 AM - 11:45 AM",
      room: "Block A2",
      status: "Upcoming",
      classroom: "JHS 2B",
    },
    {
      subject: "ICT",
      teacher: "Mr. Asare",
      time: "12:00 PM - 1:00 PM",
      room: "ICT Lab",
      status: "Upcoming",
      classroom: "JHS 2B",
    },
  ];

  

  const filteredTimetable = timetable.filter((item) => {
    const matchesClassroom =
      filters.classroom === "All Classrooms" ||
      item.classroom === filters.classroom;

    const matchesTeacher =
      filters.teacher === "All Teachers" || item.teacher === filters.teacher;

    const matchesStatus =
      filters.status === "All Status" || item.status === filters.status;

    return matchesClassroom && matchesTeacher && matchesStatus;
  });

  const inputClass = `h-11 w-full rounded-2xl border px-4 text-sm outline-none transition ${
    darkMode
      ? "border-white/10 bg-white/5 text-white placeholder:text-slate-400"
      : "border-slate-200 bg-white text-slate-900 placeholder:text-slate-400"
  }`;

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode ? "bg-slate-950 text-white" : "bg-slate-100 text-slate-900"
      }`}
    >
      <main>
        <div className="min-h-screen p-5 md:p-8">
         

          <section
            className={`mb-8 rounded-3xl border p-6 shadow-sm ${
              darkMode
                ? "border-white/10 bg-white/5"
                : "border-slate-200 bg-white"
            }`}
          >
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-2xl bg-indigo-600/10 p-3 text-indigo-500">
                <Filter className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Filters</h3>
                <p
                  className={`text-sm ${
                    darkMode ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  Filter student records and timetable by term, date, classroom,
                  teacher, and status.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              <div>
                <label className="mb-2 block text-sm font-medium">Select Term</label>
                <select
                  className={inputClass}
                  value={filters.term}
                  onChange={(e) =>
                    setFilters({ ...filters, term: e.target.value })
                  }
                >
                  <option>First Term</option>
                  <option>Second Term</option>
                  <option>Third Term</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Select Start Date
                </label>
                <input
                  type="date"
                  className={inputClass}
                  value={filters.startDate}
                  onChange={(e) =>
                    setFilters({ ...filters, startDate: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Select End Date
                </label>
                <input
                  type="date"
                  className={inputClass}
                  value={filters.endDate}
                  onChange={(e) =>
                    setFilters({ ...filters, endDate: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Select Classroom
                </label>
                <select
                  className={inputClass}
                  value={filters.classroom}
                  onChange={(e) =>
                    setFilters({ ...filters, classroom: e.target.value })
                  }
                >
                  <option>All Classrooms</option>
                  <option>JHS 1A</option>
                  <option>JHS 2B</option>
                  <option>Primary 6</option>
                  <option>KG 2</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Select Teacher
                </label>
                <select
                  className={inputClass}
                  value={filters.teacher}
                  onChange={(e) =>
                    setFilters({ ...filters, teacher: e.target.value })
                  }
                >
                  <option>All Teachers</option>
                  <option>Mr. Owusu</option>
                  <option>Mrs. Mensah</option>
                  <option>Ms. Boateng</option>
                  <option>Mr. Asare</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Select Status
                </label>
                <select
                  className={inputClass}
                  value={filters.status}
                  onChange={(e) =>
                    setFilters({ ...filters, status: e.target.value })
                  }
                >
                  <option>All Status</option>
                  <option>Next</option>
                  <option>Upcoming</option>
                  <option>Completed</option>
                  <option>Missed</option>
                </select>
              </div>
            </div>
          </section>

          <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">
            {stats.map((item) => (
              <StatCard key={item.label} item={item} darkMode={darkMode} />
            ))}
          </section>

      

<section className="mb-8">
                <div
              className={`w-full  rounded-3xl border p-6 shadow-sm ${
                darkMode
                  ? "border-white/10 bg-white/5"
                  : "border-slate-200 bg-white"
              }`}
            >
              <div className="w-full mb-5 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold">Today's Timetable</h3>
                  <p
                    className={`text-sm ${
                      darkMode ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    Filtered class schedule.
                  </p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[620px] border-separate border-spacing-y-3 text-left">
                  <thead>
                    <tr
                      className={`text-sm ${
                        darkMode ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      <th className="pb-2 font-medium text-center">#</th>
                      <th className="pb-2 font-medium text-center">Student</th>
                      <th className="pb-2 font-medium text-center">Class</th>
                      <th className="pb-2 font-medium text-center">Age</th>
                      <th className="pb-2 font-medium text-center">Room</th>
                      <th className="pb-2 font-medium text-center">Enrollment Date</th>                      
                      <th className="pb-2 font-medium text-center">Status</th>
                      
                    </tr>
                  </thead>
                  <tbody>
                    {data?.data.map((item, key) => (
                      <tr
                        key={item.id}
                        className={`${
                          darkMode ? "bg-white/5" : "bg-slate-50"
                        } text-sm`}
                      >
                        <td className="rounded-l-2xl px-4 py-4 font-semibold text-center">
                          {key+1}
                        </td>
                        <td className="rounded-l-2xl px-4 py-4 font-semibold">
                          {item.code}
                        </td>
                        <td className="px-4 py-4">{item.person.firstName} {item.person.lastName}</td>
                        <td className="px-4 py-4">{item.classroom?.name}</td>
                        <td className="px-4 py-4">{item.person.dateOfBirth}</td>
                        <td className="px-4 py-4">{item.person.gender}</td>
                        <td className="rounded-r-2xl px-4 py-4 text-center">
                          <span className="rounded-full  bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-500">
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    ))}

                    {filteredTimetable.length === 0 && (
                      <tr>
                        <td
                          colSpan={5}
                          className={`rounded-2xl px-4 py-8 text-center text-sm ${
                            darkMode ? "bg-white/5 text-slate-400" : "bg-slate-50 text-slate-500"
                          }`}
                        >
                          No timetable records found for the selected filters.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            
          </section>
        </div>
      </main>
    </div>
  );
}