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
  PersonStanding,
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
import { StatCard2 } from "../page";
import { useDashboardTheme } from "@/components/dashboard/dashboardTheme";
import { ApiResponse, Classroom, Subject, Teacher, TeacherSummary } from "@/components/utils/Interfaces";
import { useRouter } from "next/navigation";
import useRequests from "@/components/utils/UseRequests";
import Cookies from "js-cookie";
import MyDropdown from "@/components/ui/MyDropdown";
import Pagination from "@/components/ui/pagination";

export default function StudentDashboard() {
  const { darkMode } = useDashboardTheme();
  const navigate = useRouter()
  const {httpAuthGetAsync} = useRequests()
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [teachers, setTeachers] = useState<ApiResponse<Teacher[]>>();
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [classrooms, setClassrooms] = useState<Classroom[]>([]);
  const [summary, setSummary] = useState([ 
    { label: "Total Teachers", 
      value: "0", 
      icon: <PersonStanding className="h-5 w-5 text-blue-500" />, 
      iconBg: "bg-blue-500/10", change: "0", 
      note: "", 
    }, 
    { label: "Active Teachers", 
      value: "0", 
      icon: <PersonStanding className="h-5 w-5 text-emerald-500" />,
       iconBg: "bg-emerald-500/10", 
       change: "0", 
       note: "", 
      }, 
      { 
        label: "Inactive Teachers", 
        value: "0", 
        icon: <PersonStanding className="h-5 w-5 text-rose-500" />,
         iconBg: "bg-rose-500/10", 
         change: "0", 
         note: "", 
        }, 
        { 
          label: "Male Teachers", 
          value: "0", 
          icon: <PersonStanding className="h-5 w-5 text-indigo-500" />,
           iconBg: "bg-indigo-500/10", 
           change: "0", 
           note: "", 
          }, 
          { 
            label: "Female Teachers", 
            value: "0"
            , icon: <PersonStanding className="h-5 w-5 text-pink-500" />, 
            iconBg: "bg-pink-500/10", 
            change: "0", 
            note: "", 
          },
         ])

  const [page, setPage] = useState(1);
  const branchId = Cookies.get("branchId") || "";
  const [filters, setFilters] = useState({
    term: "Second Term",
    startDate: "",
    endDate: "",
    classroom: "",
    teacher: "",
    status: "",
    subject: "",
  });



 const fetchTeachers = async () => {
  try {
    setLoading(true)
    const res : ApiResponse<Teacher[]> = await httpAuthGetAsync(`/teachers?showCount=false&branchId=${branchId}
      &subjectId=${filters.subject}&classroomId=${filters.classroom}&search=${search}&page=${page}&limit=20`);

    setTeachers(res)
  } catch (error) {
    
  }finally{
    setLoading(false)
  }

  };

  const fetchClassrooms = async () => {
  try {
    setLoading(true)
    const res : ApiResponse<Classroom[]> = await httpAuthGetAsync(`/classrooms?branchId=${branchId}`);

    setClassrooms(res.data)
  } catch (error) {
    
  }finally{
    setLoading(false)
  }

  };

  const fetchSubjects = async () => {
  try {
    setLoading(true)
    const res : ApiResponse<Subject[]> = await httpAuthGetAsync(`/subjects?branchId=${branchId}`);

    setSubjects(res.data)
  } catch (error) {
    
  }finally{
    setLoading(false)
  }

  };
  
  const fetchSummary = async () => {
  try {
    setLoading(true)
    const res : ApiResponse<TeacherSummary> = await httpAuthGetAsync(`/teachers/dashboard/summary?branchId=${branchId}`);

    
setSummary([
  {
    label: "Total Teachers",
    value: res.data.totalTeachers.toString(),
    icon: <PersonStanding className="h-5 w-5 text-blue-500" />,
    iconBg: "bg-blue-500/10",
    change: "0",
    note: "",
  },
  {
    label: "Active Teachers",
    value: res.data.activeTeachers.toString(),
    icon: <PersonStanding className="h-5 w-5 text-emerald-500" />,
    iconBg: "bg-emerald-500/10",
    change: "0",
    note: "",
  },
  {
    label: "Inactive Teachers",
    value: res.data.inactiveTeachers.toString(),
    icon: <PersonStanding className="h-5 w-5 text-rose-500" />,
    iconBg: "bg-rose-500/10",
    change: "0",
    note: "",
  },
  {
    label: "Male Teachers",
    value: res.data.maleTeachers.toString(),
    icon: <PersonStanding className="h-5 w-5 text-indigo-500" />,
    iconBg: "bg-indigo-500/10",
    change: "0",
    note: "",
  },
  {
    label: "Female Teachers",
    value: res.data.femaleTeachers.toString(),
    icon: <PersonStanding className="h-5 w-5 text-pink-500" />,
    iconBg: "bg-pink-500/10",
    change: "0",
    note: "",
  },
]);

  } catch (error) {
   /// setSummary(null)
  }finally{
    
  }

  };

  useEffect(() => {
    fetchTeachers();
    fetchClassrooms()
    fetchSubjects()
    fetchSummary()
  }, [page, filters.classroom, filters.subject]);

  useEffect(()=>{
      setTimeout(() => {
        fetchTeachers()
      }, 1000);
    }, [search])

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
  <label className="mb-2 block text-sm font-medium">
    Search Teacher
  </label>
  <input
    type="text"
    placeholder="Search by name..."
    className={inputClass}
    value={search}
    onChange={(e) =>
      setSearch(e.target.value)
    }
  />
</div>

              <div>
                <MyDropdown
                label="Select Classroom"
                options={classrooms.map((classroom)=>({
                  label: classroom.name,
                  value: classroom.id.toString()
                }))}
                value={filters.classroom}
                onChange={(value)=>setFilters({...filters, classroom: value.target.value})}
              
                />
              </div>

              <div>
                <MyDropdown
                label="Select Subject"
                options={subjects.map((subject)=>({
                  label: subject.name,
                  value: subject.id.toString()
                }))}
                value={filters.subject}
                onChange={(value)=>setFilters({...filters, subject: value.target.value})}
                />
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
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>
            </div>
          </section>

          <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">
            {summary.map((item) => (
              <StatCard2 key={item.label} item={item} darkMode={darkMode} />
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
                      <th className="pb-2 font-medium text-center">Name</th>
                      <th className="pb-2 font-medium text-center">No of Classes</th>
                      <th className="pb-2 font-medium text-center">No of Subjects</th>
                      <th className="pb-2 font-medium text-center">Gender</th>                    
                      <th className="pb-2 font-medium text-center">Status</th>
                      
                    </tr>
                  </thead>
                  <tbody>
                    {teachers?.data.map((item, key) => (
                      <tr
                        key={key}
                        className={`${
                          darkMode ? "bg-white/5" : "bg-slate-50"
                        } text-sm`}
                      >
                        <td className="rounded-l-2xl px-4 py-4 font-semibold text-center">
                          {key+1}
                        </td>
                        <td className="rounded-l-2xl px-4 py-4 font-semibold">
                          {item.person.firstName +" "+ item.person.lastName}
                        </td>
                        <td className="rounded-l-2xl px-4 py-4 font-semibold text-center">
                          {item.classrooms.length}
                        </td>
                        <td className="px-4 py-4 text-center">{item.subjects.length}</td>
                        <td className="px-4 py-4 text-center">{item.person.gender}</td>
                        <td className="rounded-r-2xl px-4 py-4 text-center">
                          <span className="rounded-full  bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-500">
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    ))}

                    {teachers?.data.length === 0 && (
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
                {teachers?.pagination && (
                                  <Pagination
                                    page={teachers.pagination.page}
                                    totalPages={teachers.pagination.totalPages}
                                    total={teachers.pagination.total}
                                    limit={teachers.pagination.limit}
                                    hasNext={teachers.pagination.hasNext}
                                    hasPrevious={teachers.pagination.hasPrevious}
                                    onPageChange={(newPage) => {
                                      setPage(newPage);
                                    }}
                                  />
                                )}
              </div>
            </div>

            
          </section>
        </div>
      </main>
    </div>
  );
}