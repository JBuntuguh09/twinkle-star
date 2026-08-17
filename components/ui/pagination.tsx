"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useDashboardTheme } from "@/components/dashboard/dashboardTheme";

interface PaginationProps {
  page: number;
  totalPages: number;
  total: number;
  limit: number;
  hasNext: boolean;
  hasPrevious: boolean;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  page,
  totalPages,
  total,
  limit,
  hasNext,
  hasPrevious,
  onPageChange,
}: PaginationProps) {
  const { darkMode } = useDashboardTheme();

  const getPageNumbers = () => {
    const maxVisible = 8;

    if (totalPages <= maxVisible) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    let start = Math.max(1, page - Math.floor(maxVisible / 2));

    let end = start + maxVisible - 1;

    if (end > totalPages) {
      end = totalPages;
      start = end - maxVisible + 1;
    }

    const pages: (number | string)[] = [];

    if (start > 1) {
      pages.push(1);

      if (start > 2) {
        pages.push("...");
      }
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (end < totalPages) {
      if (end < totalPages - 1) {
        pages.push("...");
      }

      pages.push(totalPages);
    }

    return pages;
  };

  const pages = getPageNumbers();

  return (
    <div
      className={`mt-5 flex flex-col gap-4 rounded-2xl border p-4 md:flex-row md:items-center md:justify-between ${
        darkMode ? "border-white/10 bg-white/5" : "border-slate-200 bg-white"
      }`}
    >
      <p className="text-sm text-slate-500">
        Showing <b>{(page - 1) * limit + 1}</b> -
        <b>{Math.min(page * limit, total)}</b> of <b>{total}</b> records
      </p>

      <div className="flex items-center gap-2">
        <button
          disabled={!hasPrevious}
          onClick={() => onPageChange(page - 1)}
          className={`flex h-9 w-9 items-center justify-center rounded-xl border ${
            darkMode
              ? "border-white/10 bg-white/5"
              : "border-slate-200 bg-white"
          } disabled:opacity-40`}
        >
          <ChevronLeft size={18} />
        </button>

        {pages.map((item) => (
          <button
            key={item}
            onClick={() => typeof item === "number" && onPageChange(item)}
            disabled={item === "..."}
            className={`h-9 min-w-9 rounded-xl px-2 text-sm font-semibold ${
              item === page
                ? "bg-indigo-600 text-white"
                : item === "..."
                  ? "cursor-default bg-transparent"
                  : darkMode
                    ? "bg-white/5"
                    : "bg-slate-100"
            }`}
          >
            {item}
          </button>
        ))}

        <button
          disabled={!hasNext}
          onClick={() => onPageChange(page + 1)}
          className={`flex h-9 w-9 items-center justify-center rounded-xl border ${
            darkMode
              ? "border-white/10 bg-white/5"
              : "border-slate-200 bg-white"
          } disabled:opacity-40`}
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
