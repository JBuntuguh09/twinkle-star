"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Filter,
  Download,
  RefreshCcw,
  Upload,
  Plus,
  LucideSchool,
} from "lucide-react";

import { StatCard, StatCard2 } from "../page";
import { useDashboardTheme } from "@/components/dashboard/dashboardTheme";
import useRequests from "@/components/utils/UseRequests";
import {
  ApiResponse,
  ClassroomResponse,
  Subject,
  SubjectSummary,
} from "@/components/utils/Interfaces";
import MyButton from "@/components/ui/button";
import Cookies from "js-cookie";
import CreateSubjectDialog from "./CreateSubjectDialogue";
import SubjectDetailsDialog from "./ViewSubject";

export default function SubjectsDashboard() {
  const { darkMode } = useDashboardTheme();
  const { httpAuthGetAsync } = useRequests();
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [openCreate, setOpenCreate] = useState(false);
  const [classrooms, setClassrooms] = useState<ClassroomResponse>();
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
const [openDetails, setOpenDetails] = useState(false);
  const [summary, setSummary] = useState([
    {
        label: "Total Subjects",
    value: "0",
    icon: <LucideSchool className="h-5 w-5 text-blue-500" />,
    iconBg: "bg-blue-500/10",
    change: "0",
    note: "",
    },
    {
        label: "Active Subjects",
    value: "0",
    icon: <LucideSchool className="h-5 w-5 text-green-500" />,
    iconBg: "bg-green-500/10",
    change: "0",
    note: "",
    },
    {
        label: "Inactive Subjects",
    value: "0",
    icon: <LucideSchool className="h-5 w-5 text-red-500" />,
    iconBg: "bg-red-500/10",
    change: "0",
    note: "",
    },
    {
        label: "Core Subjects",
    value: "0",
    icon: <LucideSchool className="h-5 w-5 text-purple-500" />,
    iconBg: "bg-purple-500/10",
    change: "0",
    note: "",
    },
    {
        label: "Elective Subjects",
    value: "0",
    icon: <LucideSchool className="h-5 w-5 text-yellow-500" />,
    iconBg: "bg-yellow-500/10",
    change: "0",
    note: "",
    },
  ]);
  const [data, setData] = useState<ApiResponse<Subject[]>>();
  const branchId = Cookies.get("branchId");
  const orgId = Cookies.get("orgId");

  const getData = async () => {
    try {
      const res: ApiResponse<Subject[]> = await httpAuthGetAsync(
        `subjects?branchId=${branchId}&search=${search}`,
      );
      setData(res);
      console.log(res);
    } catch (error) {
      console.log(JSON.stringify(error));
    } finally {
      setLoading(false);
    }
  };
  
  const getSummary = async () => {
    try {
      const res: ApiResponse<SubjectSummary> = await httpAuthGetAsync(
        `subjects/dashboard/summary?branchId=${branchId}&organizationId=1`,
      );
      setSummary([
    {
        label: "Total Subjects",
    value: res.data.electiveSubjects.toString(),
    icon: <LucideSchool className="h-5 w-5 text-blue-500" />,
    iconBg: "bg-blue-500/10",
    change: "0",
    note: "",
    },
    {
        label: "Active Subjects",
    value: res.data.activeSubjects.toString(),
    icon: <LucideSchool className="h-5 w-5 text-green-500" />,
    iconBg: "bg-green-500/10",
    change: "0",
    note: "",
    },
    {
        label: "Inactive Subjects",
    value: res.data.inactiveSubjects.toString(),
    icon: <LucideSchool className="h-5 w-5 text-red-500" />,
    iconBg: "bg-red-500/10",
    change: "0",
    note: "",
    },
    {
        label: "Core Subjects",
    value: res.data.coreSubjects.toString(),
    icon: <LucideSchool className="h-5 w-5 text-purple-500" />,
    iconBg: "bg-purple-500/10",
    change: "0",
    note: "",
    },
    {
        label: "Elective Subjects",
    value: res.data.electiveSubjects.toString(),
    icon: <LucideSchool className="h-5 w-5 text-yellow-500" />,
    iconBg: "bg-yellow-500/10",
    change: "0",
    note: "",
    },
  ]);
      console.log(res);
    } catch (error) {
      console.log(JSON.stringify(error));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
    getSummary()
  }, []);

  useEffect(() => {
    setTimeout(() => {
      getData();
    }, 1000);
  }, [search]);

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
              <div>
                <h1 className="text-3xl font-bold">Subject Management</h1>
                <p className="text-sm text-slate-500">
                  Create, manage and organise subjects.
                </p>
              </div>

              <div className="flex gap-3 flex-wrap">
                <MyButton icon={<Plus />} onClick={() => setOpenCreate(true)}>
                  New Subject
                </MyButton>

                <MyButton
                  variant="outline"
                  icon={<Upload />}
                  // onClick={() => setOpenBulk(true)}
                >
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

                <MyButton
                  variant="outline"
                  icon={<Download />}
                  // onClick={exportExcel}
                >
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
                  Search Subject
                </label>
                <input
                  type="text"
                  placeholder="Search by name..."
                  className={inputClass}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>
          </section>

          <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">
            {summary?.map((item, key)=>(
                <StatCard2 key={key} item={item} darkMode={darkMode}/>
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
                        Code
                      </th>
                      <th className="pb-2 font-medium text-center">Name</th>
                     
                      <th className="pb-2 font-medium text-center">
                        NO of Classrooms
                      </th>
                      
                      <th className="pb-2 font-medium text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody>

                    {data?.data.map((item, key) => (
  <tr
    key={item.id}
    onClick={() => {
      setSelectedSubject(item);
      setOpenDetails(true);
    }}
    className={`
      cursor-pointer text-sm transition
      ${
        darkMode
          ? "bg-white/5 hover:bg-white/10"
          : "bg-slate-50 hover:bg-slate-100"
      }
    `}
  >
    <td className="rounded-l-2xl px-4 py-4 text-center font-semibold">
      {key + 1}
    </td>

    <td className="px-4 py-4 text-center">
      {item.code}
    </td>

    <td className="px-4 py-4 font-semibold">
      {item.name}
    </td>

    <td className="px-4 py-4 text-center">
      {item.classrooms?.length ?? 0}
    </td>

    <td className="rounded-r-2xl px-4 py-4 text-center">
      <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-500">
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
                          No subject records found for the selected filters.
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
      ```tsx
<CreateSubjectDialog
  open={openCreate}
  onOpenChange={setOpenCreate}
  afterSubmit={() => {
    getData();
    getSummary();
  }}
/>
<SubjectDetailsDialog
  open={openDetails}
  onOpenChange={setOpenDetails}
  subjectMain={selectedSubject}
  darkMode={darkMode}
/>

    </div>
  );
}
