"use client";

import Link from "next/link";
import { ArrowLeft, UserPlus } from "lucide-react";

import { useDashboardTheme } from "@/components/dashboard/dashboardTheme";
import MyButton from "@/components/ui/button";

// We'll build this in Part 2
import GuardianForm from "./components/GuardiansForm";

export default function CreateGuardianPage() {
  const { darkMode } = useDashboardTheme();

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode
          ? "bg-slate-950 text-white"
          : "bg-slate-100 text-slate-900"
      }`}
    >
      <main className="p-5 md:p-8">

        {/* Header */}

        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

          <div className="flex items-start gap-4">

            <Link href="/dashboard/guardians">
              <MyButton
                variant="outline"
                icon={<ArrowLeft size={18} />}
              >
                Back
              </MyButton>
            </Link>

            <div>
              <div className="flex items-center gap-3">

                <div className="rounded-2xl bg-indigo-500/10 p-3 text-indigo-600">
                  <UserPlus className="h-7 w-7" />
                </div>

                <div>
                  <h1 className="text-3xl font-bold">
                    Create Guardian
                  </h1>

                  <p
                    className={`mt-1 ${
                      darkMode
                        ? "text-slate-400"
                        : "text-slate-500"
                    }`}
                  >
                    Register a new legal guardian and assign
                    one or more students.
                  </p>
                </div>

              </div>
            </div>

          </div>

        </div>

        {/* Form */}

        <GuardianForm />

      </main>
    </div>
  );
}