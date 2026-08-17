'use client';

import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useDashboardTheme } from "@/components/dashboard/dashboardTheme";

interface SelectOption {
  label: string;
  value: string | number;
}

interface SelectFieldProps {
  label?: string;
  value: string | number;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: SelectOption[];
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  error?: string;
  name?: string;
}

export default function MyDropdown({
  label,
  value,
  onChange,
  options,
  placeholder = "Select an option",
  required = false,
  disabled = false,
  className,
  error,
  name,
}: SelectFieldProps) {
  const { darkMode } = useDashboardTheme();

  return (
    <div className="space-y-2">
      {label && (
        <label
          className={cn(
            "block text-sm font-medium",
            darkMode ? "text-slate-200" : "text-slate-700"
          )}
        >
          {label}
          {required && (
            <span className="ml-1 text-red-500">*</span>
          )}
        </label>
      )}

      <div className="relative">
        <select
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className={cn(
            "w-full appearance-none rounded-2xl border px-4 py-3 pr-11 text-sm shadow-sm outline-none transition-all duration-200",

            darkMode
              ? "border-white/10 bg-white/5 text-white placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20"
              : "border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100",

            disabled &&
              (darkMode
                ? "cursor-not-allowed border-white/10 bg-white/10 text-slate-500"
                : "cursor-not-allowed bg-slate-100 text-slate-400"),

            error &&
              (darkMode
                ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                : "border-red-400 focus:border-red-500 focus:ring-red-100"),

            className
          )}
        >
          <option value="">{placeholder}</option>

          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              className={
                darkMode
                  ? "bg-slate-900 text-white"
                  : "bg-white text-slate-900"
              }
            >
              {option.label}
            </option>
          ))}
        </select>

        <ChevronDown
          className={cn(
            "pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2",
            darkMode ? "text-slate-400" : "text-slate-500"
          )}
        />
      </div>

      {error && (
        <p className="text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}