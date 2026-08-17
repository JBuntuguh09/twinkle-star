"use client";

import { motion } from "framer-motion";
import { GraduationCap, ShieldCheck, Users, BookOpen } from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const features = [
    {
      icon: BookOpen,
      title: "Academic Management",
      desc: "Handle classes, subjects, attendance, and assessments in one place.",
    },
    {
      icon: Users,
      title: "Student Records",
      desc: "Keep student, parent, and staff information organized and accessible.",
    },
    {
      icon: ShieldCheck,
      title: "Secure Access",
      desc: "Protected login for administrators, teachers, and school staff.",
    },
  ];

  return (
    <main className="relative flex min-h-screen overflow-hidden bg-slate-100">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.18),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(16,185,129,0.16),_transparent_30%),linear-gradient(135deg,_#0f172a,_#1e293b,_#334155)]" />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Left Side */}
      <div className="relative hidden w-1/2 lg:flex items-center justify-center p-12 xl:p-16 text-white">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-xl"
        >
          <div className="mb-8 inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-md">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-sky-200">
                School Management System
              </p>
              <h1 className="text-xl font-semibold">Twinkle Star School</h1>
            </div>
          </div>

          <h2 className="mb-5 text-4xl font-bold leading-tight xl:text-5xl">
            Welcome back to your school management portal
          </h2>

          <p className="mb-10 max-w-lg text-base leading-7 text-slate-200 xl:text-lg">
            Manage admissions, attendance, results, staff, fees, and academic
            records from one secure and modern platform.
          </p>

          <div className="grid gap-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-md"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="mb-1 text-lg font-semibold">
                      {feature.title}
                    </h3>
                    <p className="text-sm leading-6 text-slate-200">
                      {feature.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Right Side */}
      <div className="relative flex w-full items-center justify-center p-6 sm:p-8 lg:w-1/2 lg:p-12">
        <motion.div
          initial={{ opacity: 0, y: 45 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          <div className="rounded-3xl border border-white/40 bg-white/80 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
            <div className="mb-8 text-center lg:text-left">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-white lg:mx-0">
                <GraduationCap className="h-7 w-7" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">
                Sign in to continue
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Access your dashboard to manage students, staff, classes, and
                school operations.
              </p>
            </div>

            {children}
          </div>
        </motion.div>
      </div>
    </main>
  );
}