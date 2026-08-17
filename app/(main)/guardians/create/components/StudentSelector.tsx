"use client";

import { useEffect, useState } from "react";
import { Search, UserPlus, Trash2, Loader2 } from "lucide-react";
import { useDashboardTheme } from "@/components/dashboard/dashboardTheme";
import useRequests from "@/components/utils/UseRequests";
import { GuardianFormData } from "./GuardiansForm";
import Cookies from "js-cookie";

interface Student {
  id: number;
  code: string;
  status: string;

  person: {
    firstName: string;
    middleName?: string;
    lastName: string;
    gender: string;
  };

  classroom?: {
    name: string;
  };
}

interface ApiResponse<T> {
  status: boolean;
  message: string;
  data: T;
}

interface Props {
  form: GuardianFormData;
  updateField: (
    key: keyof GuardianFormData,
    value: any
  ) => void;
}

export default function StudentSelector({
  form,
  updateField,
}: Props) {
  const { darkMode } = useDashboardTheme();

  const { httpAuthGetAsync } = useRequests();

  const [loading, setLoading] = useState(false);

  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const [students, setStudents] = useState<Student[]>([]);

  const [selectedStudents, setSelectedStudents] = useState<Student[]>([]);

  const inputClass = `h-11 w-full rounded-2xl border px-4 text-sm outline-none transition ${
    darkMode
      ? "border-white/10 bg-white/5 text-white"
      : "border-slate-200 bg-white text-slate-900"
  }`;

  const searchStudents = async () => {
    if (query.trim() === "") {
      setStudents([]);
      return;
    }

    try {
    const branchId =  Cookies.get("branchId")
    console.log("branchId ", branchId)
    console.log("branchId ", `students?page=1&limit=20&branchId=1&sortBy=id&order=DESC`)
      setLoading(true);

      const response:  ApiResponse<Student[]> =
        await httpAuthGetAsync(
          `students?search=${query}&branchId=${branchId}&sortBy=id&order=DESC&page=${page}&limit=20`
          //students?page=1&limit=20&branchId=1&sortBy=id&order=DESC
        );
        console.log("response ", response)
      setStudents(response.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timeout = setTimeout(() => {
      searchStudents();
    }, 500);

    return () => clearTimeout(timeout);
  }, [query]);

  const addStudent = (student: Student) => {
    const exists = selectedStudents.find(
      (x) => x.id === student.id
    );

    if (exists) return;

    const updated = [...selectedStudents, student];

    setSelectedStudents(updated);

    updateField(
      "students",
      updated.map((x) => x.id)
    );

    setStudents([]);

    setQuery("");
  };

  const removeStudent = (id: number) => {
    const updated = selectedStudents.filter(
      (x) => x.id !== id
    );

    setSelectedStudents(updated);

    updateField(
      "students",
      updated.map((x) => x.id)
    );
  };

  return (
    <div className="space-y-6">

      <div>

        <h2 className="text-xl font-bold">
          Assign Students
        </h2>

        <p
          className={`text-sm ${
            darkMode
              ? "text-slate-400"
              : "text-slate-500"
          }`}
        >
          Search and attach one or more students to
          this guardian.
        </p>

      </div>

      <div className="relative">

        <Search
          className="absolute left-4 top-3.5"
          size={18}
        />

        <input
          className={`${inputClass} pl-11`}
          placeholder="Search student by name or admission number..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

      </div>

      {loading && (
        <div className="flex items-center gap-2 text-sm">

          <Loader2
            className="animate-spin"
            size={18}
          />

          Searching students...

        </div>
      )}

      {students.length > 0 && (
        <div
          className={`rounded-2xl border overflow-hidden ${
            darkMode
              ? "border-white/10 bg-slate-900"
              : "border-slate-200 bg-white"
          }`}
        >
          {students.map((student) => (
            <button
              key={student.id}
              type="button"
              onClick={() => addStudent(student)}
              className={`w-full px-5 py-4 text-left transition flex items-center justify-between ${
                darkMode
                  ? "hover:bg-white/5"
                  : "hover:bg-slate-100"
              }`}
            >
              <div>

                <div className="font-semibold">

                  {student.person.firstName}{" "}
                  {student.person.middleName}{" "}
                  {student.person.lastName}

                </div>

                <div className="text-xs text-slate-500">

                  {student.code}

                  {student.classroom &&
                    ` • ${student.classroom.name}`}

                </div>

              </div>

              <UserPlus
                size={18}
                className="text-indigo-500"
              />

            </button>
          ))}
        </div>
      )}

      <div
        className={`rounded-3xl border overflow-hidden ${
          darkMode
            ? "border-white/10"
            : "border-slate-200"
        }`}
      >

        <table className="w-full">

          <thead
            className={
              darkMode
                ? "bg-white/5"
                : "bg-slate-100"
            }
          >
            <tr>

              <th className="p-4 text-left">
                Student
              </th>

              <th className="p-4 text-left">
                Admission No.
              </th>

              <th className="p-4 text-left">
                Classroom
              </th>

              <th className="p-4 text-center">
                Action
              </th>

            </tr>
          </thead>

          <tbody>

            {selectedStudents.map((student) => (
              <tr key={student.id}>

                <td className="p-4">

                  {student.person.firstName}{" "}
                  {student.person.lastName}

                </td>

                <td className="p-4">
                  {student.code}
                </td>

                <td className="p-4">
                  {student.classroom?.name ?? "-"}
                </td>

                <td className="text-center">

                  <button
                    type="button"
                    onClick={() =>
                      removeStudent(student.id)
                    }
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 size={18} />
                  </button>

                </td>

              </tr>
            ))}

            {selectedStudents.length === 0 && (
              <tr>

                <td
                  colSpan={4}
                  className="py-10 text-center text-slate-500"
                >
                  No students selected.
                </td>

              </tr>
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}