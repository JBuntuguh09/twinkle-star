"use client";

import { useState } from "react";
import {
  BookOpen,
  Building2,
  Check,
  X,
  Hash,
  Layers3,
  FileText,
} from "lucide-react";

import useRequests from "@/components/utils/UseRequests";
import { useDashboardTheme } from "@/components/dashboard/dashboardTheme";
import Cookies from "js-cookie";

interface CreateSubjectDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  afterSubmit?: () => void;
}

interface SubjectForm {
  code: string;
  name: string;
  description: string;
  credits: string;
  department: string;
  organizationId: string;
  branchId: string;
  isElective: boolean;
  isCore: boolean;
  isOptional: boolean;
  status: string;
  createdBy: string;
}

const initialForm: SubjectForm = {
  code: "",
  name: "",
  description: "",
  credits: "0",
  department: "",
  organizationId: "",
  branchId: "",
  isElective: false,
  isCore: false,
  isOptional: false,
  status: "Active",
  createdBy: "",
};

export default function CreateSubjectDialog({
  open,
  onOpenChange,
  afterSubmit,
}: CreateSubjectDialogProps) {
  const { darkMode } = useDashboardTheme();
  const { httpAuthPostAsync } = useRequests();

  const [form, setForm] = useState<SubjectForm>(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!open) return null;

  const inputClass = `h-11 w-full rounded-2xl border px-4 text-sm outline-none transition ${
    darkMode
      ? "border-white/10 bg-white/5 text-white placeholder:text-slate-500 focus:border-indigo-500"
      : "border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:border-indigo-500"
  }`;

  const textareaClass = `min-h-[100px] w-full resize-none rounded-2xl border px-4 py-3 text-sm outline-none transition ${
    darkMode
      ? "border-white/10 bg-white/5 text-white placeholder:text-slate-500 focus:border-indigo-500"
      : "border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:border-indigo-500"
  }`;

  const updateField = <K extends keyof SubjectForm>(
    field: K,
    value: SubjectForm[K],
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setError("");
    const branchId =  Cookies.get("branchId")
    const orgId =  Cookies.get("orgId")

    if (!form.name.trim()) {
      setError("Subject name is required.");
      return;
    }

    if (!form.organizationId) {
      setError("Organization ID is required.");
      return;
    }

    if (!form.branchId) {
      setError("Branch ID is required.");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        code: form.code.trim(),
        name: form.name.trim(),
        description: form.description.trim() || undefined,
        credits: Number(form.credits) || 0,
        department: form.department.trim() || undefined,
        organizationId: Number(orgId),
        branchId: Number(branchId),
        isElective: form.isElective,
        isCore: form.isCore,
        isOptional: form.isOptional,
        status: form.status,
        createdBy: form.createdBy.trim() || undefined,
      };

      await httpAuthPostAsync("/subjects", payload);

      setForm(initialForm);
      onOpenChange(false);
      afterSubmit?.();
    } catch (err: any) {
      console.error(err);

      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Failed to create subject.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => !loading && onOpenChange(false)}
      />

      {/* Modal */}
      <div
        className={`relative z-10 w-full max-w-3xl overflow-hidden rounded-[28px] border shadow-2xl ${
          darkMode
            ? "border-white/10 bg-slate-950 text-white"
            : "border-slate-200 bg-white text-slate-900"
        }`}
      >
        {/* Header */}
        <div
          className={`flex items-center justify-between border-b px-6 py-5 ${
            darkMode ? "border-white/10" : "border-slate-200"
          }`}
        >
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600/10 text-indigo-500">
              <BookOpen className="h-6 w-6" />
            </div>

            <div>
              <h2 className="text-xl font-bold">
                Create New Subject
              </h2>

              <p
                className={`mt-1 text-sm ${
                  darkMode ? "text-slate-400" : "text-slate-500"
                }`}
              >
                Add a new subject to the school curriculum.
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={loading}
            onClick={() => onOpenChange(false)}
            className={`rounded-xl p-2 transition ${
              darkMode
                ? "text-slate-400 hover:bg-white/10 hover:text-white"
                : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit}>
          <div className="max-h-[70vh] overflow-y-auto px-6 py-6">
            {error && (
              <div className="mb-5 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-500">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {/* Subject Code */}
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Subject Code
                </label>

                <div className="relative">
                  <Hash className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                  <input
                    value={form.code}
                    onChange={(e) =>
                      updateField("code", e.target.value.toUpperCase())
                    }
                    placeholder="e.g. MATH101"
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </div>

              {/* Subject Name */}
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Subject Name
                  <span className="ml-1 text-red-500">*</span>
                </label>

                <div className="relative">
                  <BookOpen className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                  <input
                    value={form.name}
                    onChange={(e) =>
                      updateField("name", e.target.value)
                    }
                    placeholder="e.g. Mathematics"
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </div>

              {/* Department */}
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Department
                </label>

                <div className="relative">
                  <Building2 className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                  <input
                    value={form.department}
                    onChange={(e) =>
                      updateField("department", e.target.value)
                    }
                    placeholder="e.g. Science"
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </div>

              {/* Credits */}
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Credits
                </label>

                <div className="relative">
                  <Layers3 className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                  <input
                    type="number"
                    min="0"
                    value={form.credits}
                    onChange={(e) =>
                      updateField("credits", e.target.value)
                    }
                    placeholder="e.g. 3"
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </div>


              {/* Status */}
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Status
                </label>

                <select
                  value={form.status}
                  onChange={(e) =>
                    updateField("status", e.target.value)
                  }
                  className={inputClass}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              {/* Description */}
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium">
                  Description
                </label>

                <div className="relative">
                  <FileText className="absolute left-4 top-4 h-4 w-4 text-slate-400" />

                  <textarea
                    value={form.description}
                    onChange={(e) =>
                      updateField("description", e.target.value)
                    }
                    placeholder="Describe the subject..."
                    className={`${textareaClass} pl-11`}
                  />
                </div>
              </div>
            </div>

            {/* Subject Type */}
            <div className="mt-6">
              <p className="mb-3 text-sm font-semibold">
                Subject Classification
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {/* Core */}
                <label
                  className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 transition ${
                    form.isCore
                      ? "border-indigo-500 bg-indigo-500/10"
                      : darkMode
                        ? "border-white/10 bg-white/5 hover:bg-white/10"
                        : "border-slate-200 bg-slate-50 hover:bg-slate-100"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={form.isCore}
                    onChange={(e) =>
                      updateField("isCore", e.target.checked)
                    }
                    className="sr-only"
                  />

                  <div
                    className={`flex h-5 w-5 items-center justify-center rounded-md border ${
                      form.isCore
                        ? "border-indigo-500 bg-indigo-600 text-white"
                        : "border-slate-400"
                    }`}
                  >
                    {form.isCore && (
                      <Check className="h-3.5 w-3.5" />
                    )}
                  </div>

                  <div>
                    <p className="text-sm font-semibold">
                      Core Subject
                    </p>
                    <p className="text-xs text-slate-500">
                      Required
                    </p>
                  </div>
                </label>

                {/* Elective */}
                <label
                  className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 transition ${
                    form.isElective
                      ? "border-yellow-500 bg-yellow-500/10"
                      : darkMode
                        ? "border-white/10 bg-white/5 hover:bg-white/10"
                        : "border-slate-200 bg-slate-50 hover:bg-slate-100"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={form.isElective}
                    onChange={(e) =>
                      updateField("isElective", e.target.checked)
                    }
                    className="sr-only"
                  />

                  <div
                    className={`flex h-5 w-5 items-center justify-center rounded-md border ${
                      form.isElective
                        ? "border-yellow-500 bg-yellow-500 text-white"
                        : "border-slate-400"
                    }`}
                  >
                    {form.isElective && (
                      <Check className="h-3.5 w-3.5" />
                    )}
                  </div>

                  <div>
                    <p className="text-sm font-semibold">
                      Elective
                    </p>
                    <p className="text-xs text-slate-500">
                      Student choice
                    </p>
                  </div>
                </label>

                {/* Optional */}
                <label
                  className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 transition ${
                    form.isOptional
                      ? "border-purple-500 bg-purple-500/10"
                      : darkMode
                        ? "border-white/10 bg-white/5 hover:bg-white/10"
                        : "border-slate-200 bg-slate-50 hover:bg-slate-100"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={form.isOptional}
                    onChange={(e) =>
                      updateField("isOptional", e.target.checked)
                    }
                    className="sr-only"
                  />

                  <div
                    className={`flex h-5 w-5 items-center justify-center rounded-md border ${
                      form.isOptional
                        ? "border-purple-500 bg-purple-600 text-white"
                        : "border-slate-400"
                    }`}
                  >
                    {form.isOptional && (
                      <Check className="h-3.5 w-3.5" />
                    )}
                  </div>

                  <div>
                    <p className="text-sm font-semibold">
                      Optional
                    </p>
                    <p className="text-xs text-slate-500">
                      Not mandatory
                    </p>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div
            className={`flex items-center justify-end gap-3 border-t px-6 py-5 ${
              darkMode ? "border-white/10" : "border-slate-200"
            }`}
          >
            <button
              type="button"
              disabled={loading}
              onClick={() => onOpenChange(false)}
              className={`rounded-2xl px-5 py-2.5 text-sm font-semibold transition ${
                darkMode
                  ? "bg-white/5 text-slate-300 hover:bg-white/10"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="rounded-2xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Creating..." : "Create Subject"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}