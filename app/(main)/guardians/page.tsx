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
  Download,
  RefreshCcw,
  Upload,
  Plus,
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
import useRequests from "@/components/utils/UseRequests";
import {
  ApiResponse,
  ClassroomResponse,
  Guardian,
} from "@/components/utils/Interfaces";
import MyButton from "@/components/ui/button";
import { useRouter } from "next/navigation";
import Pagination from "@/components/ui/pagination";
import { getRelationshipOptions, getStatusOptions } from "@/components/utils/ShortCutTo";

export default function StudentDashboard() {
  const navigate = useRouter();
  const { darkMode } = useDashboardTheme();
  const { httpAuthGetAsync } = useRequests();
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const limit = 20;
  // const [search, setSearch] = useState("")
  const [openCreate, setOpenCreate] = useState(false);
  const [data, setData] = useState<ApiResponse<Guardian[]>>();
  const [relation, setRelation] = useState("");
  const [status, setStatus] = useState("");

  const getData = async () => {
    try {
      const res: ApiResponse<Guardian[]> = await httpAuthGetAsync(
        `guardians?search=${search}&page=${page}&limit=${limit}&relationship=${relation}&status=${status}`,
      );
      setData(res);
    } catch (error) {
      console.log(JSON.stringify(error));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, [page]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPage(1);
      getData();
    }, 500);

    return () => clearTimeout(timer);
  }, [search, relation, status]);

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
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <h1 className="text-3xl font-bold">Legal Guardian Management</h1>

              <p className="text-sm text-slate-500">
                Register, manage and monitor students' legal guardians.
              </p>

              <div className="flex gap-3 flex-wrap">
                <MyButton
                  icon={<Plus />}
                  onClick={() => navigate.push("/guardians/create")}
                >
                  New Guardian
                </MyButton>

                <MyButton variant="outline" icon={<Upload />}>
                  Bulk Upload
                </MyButton>

                <MyButton
                  variant="outline"
                  icon={<RefreshCcw />}
                  loading={loading}
                  onClick={getData}
                >
                  Refresh
                </MyButton>

                <MyButton variant="outline" icon={<Download />}>
                  Export
                </MyButton>
              </div>
            </div>

            <div className="my-5 flex items-center gap-3">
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
                  Search Guardian
                </label>

                <input
                  className={inputClass}
                  placeholder="Guardian name, phone, email or student..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Relationship
                </label>

                <select value={relation}
                onChange={(e)=>setRelation(e.target.value)} className={inputClass}>
                 
                  {getRelationshipOptions().map((option, key)=>(
                    <option key={key} value={option.value}>{option.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">Status</label>

                <select value={status} 
                onChange={(e)=>setStatus(e.target.value)}
                className={inputClass}>
                  {getStatusOptions().map((option, key)=>(
                    <option key={key} value={option.value}>{option.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-2">
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={data?.data}>
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="name" />

                <YAxis />

                <Tooltip />

                <Bar dataKey="totalStudents" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={data?.data}>
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="name" />

                <YAxis />

                <Tooltip />

                <Area dataKey="totalTeachers" type="monotone" />
              </AreaChart>
            </ResponsiveContainer>
          </section>

          <section className="mb-8">
            <div
              className={`w-full  rounded-3xl border p-6 shadow-sm ${
                darkMode
                  ? "border-white/10 bg-white/5"
                  : "border-slate-200 bg-white"
              }`}
            >
              {/* <div className="w-full mb-5 flex items-center justify-between">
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
              </div> */}

              <div className="overflow-x-auto">
                <table className="w-full min-w-[620px] border-separate border-spacing-y-3 text-left">
                  <thead>
                    <tr
                      className={`text-sm ${
                        darkMode ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      <th className="pb-2 font-medium text-center">#</th>
                      <th className="pb-2 font-medium text-center">
                        Classroom
                      </th>
                      <th className="pb-2 font-medium text-center">Gender</th>
                      <th className="pb-2 font-medium text-center">
                        Relationship
                      </th>
                      <th className="pb-2 font-medium text-center">
                        No of Students
                      </th>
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
                          {(page - 1) * limit + key + 1}
                        </td>
                        <td className="rounded-l-2xl px-4 py-4 font-semibold">
                          {item.person.firstName} {item.person.lastName}
                        </td>
                        <td className="px-4 py-4 text-center">
                          {item.person.gender}
                        </td>
                        <td className="px-4 py-4 text-center">
                          {item.relationship}
                        </td>
                        <td className="px-4 py-4 text-center">
                          {item.studentGuardians.length}
                        </td>
                        <td className="rounded-r-2xl px-4 py-4 text-center">
                          <span className="rounded-full  bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-500">
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    ))}

                    {data?.data.length === 0 && (
                      <tr>
                        <td
                          colSpan={5}
                          className={`rounded-2xl px-4 py-8 text-center text-sm ${
                            darkMode
                              ? "bg-white/5 text-slate-400"
                              : "bg-slate-50 text-slate-500"
                          }`}
                        >
                          No guardian records found for the selected filters.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
                {data?.pagination && (
                  <Pagination
                    page={data.pagination.page}
                    totalPages={data.pagination.totalPages}
                    total={data.pagination.total}
                    limit={data.pagination.limit}
                    hasNext={data.pagination.hasNext}
                    hasPrevious={data.pagination.hasPrevious}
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
      {/* <CreateClassroomDialog
    open={openCreate}
    onOpenChange={setOpenCreate}
    afterSubmit={()=>{}}
    /> */}
    </div>
  );
}
