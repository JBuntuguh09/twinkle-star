"use client";

import React from "react";
import {
  X,
  Users,
  GraduationCap,
  BookOpen,
  Building2,
  CheckCircle2,
  User,
} from "lucide-react";

import MyButton from "@/components/ui/button";
import { Subject } from "@/components/utils/Interfaces";

interface SubjectDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  subjectMain: Subject | null;
  darkMode?: boolean;
}

export default function SubjectDetailsDialog({
  open,
  onOpenChange,
  subjectMain,
  darkMode = false,
}: SubjectDetailsDialogProps) {
  if (!open || !subjectMain) return null;

  let subject:Subject = subjectMain

  const students = subject.students ?? [];
  const teachers = subject.teachers ?? [];
  const classrooms = subject.classrooms ?? [];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={() => onOpenChange(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`
          relative flex max-h-[90vh] w-full max-w-5xl flex-col
          overflow-hidden rounded-3xl border shadow-2xl
          ${
            darkMode
              ? "border-white/10 bg-slate-950 text-white"
              : "border-slate-200 bg-white text-slate-900"
          }
        `}
      >
        {/* Header */}
        <SubjectHeader
          subject={subject}
          darkMode={darkMode}
          onClose={() => onOpenChange(false)}
        />

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Basic Information */}
          <section className="mb-7">
            <SectionTitle
              title="Subject Information"
              icon={<BookOpen className="h-5 w-5" />}
              darkMode={darkMode}
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <DetailCard
                darkMode={darkMode}
                label="Subject Code"
                value={subject.code}
                icon={<BookOpen className="h-5 w-5" />}
              />

              <DetailCard
                darkMode={darkMode}
                label="Credits"
                value={String(subject.credits ?? 0)}
                icon={<GraduationCap className="h-5 w-5" />}
              />

              <DetailCard
                darkMode={darkMode}
                label="Department"
                value={subject.department || "N/A"}
                icon={<Building2 className="h-5 w-5" />}
              />

              <DetailCard
                darkMode={darkMode}
                label="Status"
                value={subject.status || "N/A"}
                icon={<CheckCircle2 className="h-5 w-5" />}
              />
            </div>
          </section>

          {/* Description */}
          <section className="mb-7">
            <div
              className={`
                rounded-2xl border p-5
                ${
                  darkMode
                    ? "border-white/10 bg-white/5"
                    : "border-slate-200 bg-slate-50"
                }
              `}
            >
              <h3 className="mb-2 font-semibold">Description</h3>

              <p
                className={
                  darkMode
                    ? "text-sm leading-6 text-slate-400"
                    : "text-sm leading-6 text-slate-600"
                }
              >
                {subject.description || "No description available."}
              </p>
            </div>
          </section>

          {/* Subject Type */}
          <section className="mb-7">
            <SectionTitle
              title="Subject Type"
              icon={<BookOpen className="h-5 w-5" />}
              darkMode={darkMode}
            />

            <div className="flex flex-wrap gap-3">
              {subject.isCore && (
                <TypeBadge
                  label="Core Subject"
                  className="bg-purple-500/10 text-purple-500"
                />
              )}

              {subject.isElective && (
                <TypeBadge
                  label="Elective"
                  className="bg-yellow-500/10 text-yellow-500"
                />
              )}

              {subject.isOptional && (
                <TypeBadge
                  label="Optional"
                  className="bg-blue-500/10 text-blue-500"
                />
              )}

              {!subject.isCore &&
                !subject.isElective &&
                !subject.isOptional && (
                  <span className="text-sm text-slate-500">
                    No subject type specified.
                  </span>
                )}
            </div>
          </section>

          {/* Assignment Summary */}
          <section className="mb-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <CountCard
                darkMode={darkMode}
                icon={<Users className="h-6 w-6" />}
                label="Students"
                count={students.length}
              />

              <CountCard
                darkMode={darkMode}
                icon={<User className="h-6 w-6" />}
                label="Teachers"
                count={teachers.length}
              />

              <CountCard
                darkMode={darkMode}
                icon={<Building2 className="h-6 w-6" />}
                label="Classrooms"
                count={classrooms.length}
              />
            </div>
          </section>

          {/* Teachers */}
          <PeopleSection
            darkMode={darkMode}
            title="Assigned Teachers"
            icon={<User className="h-5 w-5" />}
            emptyText="No teachers assigned to this subject."
          >
            {teachers.map((teacher) => (
              <PersonCard
                key={teacher.id}
                darkMode={darkMode}
                name={`${teacher.person?.firstName ?? ""} ${
                  teacher.person?.middleName ?? ""
                } ${teacher.person?.lastName ?? ""}`.trim()}
                code={teacher.code}
                status={teacher.status}
                email={teacher.person?.email}
              />
            ))}
          </PeopleSection>

          {/* Classrooms */}
          <PeopleSection
            darkMode={darkMode}
            title="Assigned Classrooms"
            icon={<Building2 className="h-5 w-5" />}
            emptyText="No classrooms assigned to this subject."
          >
            {classrooms.map((classroom) => (
              <PersonCard
                key={classroom.id}
                darkMode={darkMode}
                name={classroom.name}
                code={classroom.code}
                status={classroom.status}
                description={classroom.description}
              />
            ))}
          </PeopleSection>

          {/* Students */}
          <PeopleSection
            darkMode={darkMode}
            title="Assigned Students"
            icon={<GraduationCap className="h-5 w-5" />}
            emptyText="No students assigned to this subject."
          >
            {students.map((student) => (
              <PersonCard
                key={student.id}
                darkMode={darkMode}
                name={`${student.person?.firstName ?? ""} ${
                  student.person?.middleName ?? ""
                } ${student.person?.lastName ?? ""}`.trim()}
                code={`Student Code: ${student.code}`}
                status={student.status}
                email={student.person?.email}
              />
            ))}
          </PeopleSection>
        </div>

        {/* Footer */}
        <div
          className={`
            flex justify-end border-t px-6 py-4
            ${darkMode ? "border-white/10" : "border-slate-200"}
          `}
        >
          <MyButton
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Close
          </MyButton>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Header                                                                     */
/* -------------------------------------------------------------------------- */

function SubjectHeader({
  subject,
  darkMode,
  onClose,
}: {
  subject: Subject;
  darkMode: boolean;
  onClose: () => void;
}) {
  return (
    <div
      className={`
        flex items-center justify-between border-b px-6 py-5
        ${darkMode ? "border-white/10" : "border-slate-200"}
      `}
    >
      <div className="flex items-center gap-4">
        <div
          className={`
            flex h-12 w-12 items-center justify-center rounded-2xl
            ${
              darkMode
                ? "bg-indigo-500/10 text-indigo-400"
                : "bg-indigo-50 text-indigo-600"
            }
          `}
        >
          <BookOpen className="h-6 w-6" />
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-xl font-bold">{subject.name}</h2>

            <span
              className={`
                rounded-full px-3 py-1 text-xs font-semibold
                ${
                  subject.status === "Active"
                    ? "bg-emerald-500/10 text-emerald-500"
                    : "bg-red-500/10 text-red-500"
                }
              `}
            >
              {subject.status}
            </span>
          </div>

          <p
            className={
              darkMode
                ? "text-sm text-slate-400"
                : "text-sm text-slate-500"
            }
          >
            {subject.code}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onClose}
        className={`
          rounded-xl p-2 transition
          ${
            darkMode
              ? "text-slate-400 hover:bg-white/10 hover:text-white"
              : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          }
        `}
      >
        <X className="h-5 w-5" />
      </button>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Section Title                                                              */
/* -------------------------------------------------------------------------- */

function SectionTitle({
  title,
  icon,
  darkMode,
}: {
  title: string;
  icon: React.ReactNode;
  darkMode: boolean;
}) {
  return (
    <div className="mb-4 flex items-center gap-2">
      <div className={darkMode ? "text-indigo-400" : "text-indigo-600"}>
        {icon}
      </div>

      <h3 className="text-lg font-bold">{title}</h3>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Detail Card                                                                */
/* -------------------------------------------------------------------------- */

function DetailCard({
  darkMode,
  label,
  value,
  icon,
}: {
  darkMode: boolean;
  label: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div
      className={`
        rounded-2xl border p-4
        ${
          darkMode
            ? "border-white/10 bg-white/5"
            : "border-slate-200 bg-slate-50"
        }
      `}
    >
      <div className="mb-3 flex items-center gap-2">
        <div className={darkMode ? "text-indigo-400" : "text-indigo-600"}>
          {icon}
        </div>

        <span
          className={
            darkMode
              ? "text-xs text-slate-400"
              : "text-xs text-slate-500"
          }
        >
          {label}
        </span>
      </div>

      <p className="truncate font-semibold">{value}</p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Count Card                                                                 */
/* -------------------------------------------------------------------------- */

function CountCard({
  darkMode,
  icon,
  label,
  count,
}: {
  darkMode: boolean;
  icon: React.ReactNode;
  label: string;
  count: number;
}) {
  return (
    <div
      className={`
        rounded-2xl border p-5
        ${
          darkMode
            ? "border-white/10 bg-white/5"
            : "border-slate-200 bg-white"
        }
      `}
    >
      <div className="flex items-center justify-between">
        <div
          className={`
            flex h-11 w-11 items-center justify-center rounded-xl
            ${
              darkMode
                ? "bg-indigo-500/10 text-indigo-400"
                : "bg-indigo-50 text-indigo-600"
            }
          `}
        >
          {icon}
        </div>

        <span className="text-2xl font-bold">{count}</span>
      </div>

      <p
        className={`
          mt-3 text-sm
          ${darkMode ? "text-slate-400" : "text-slate-500"}
        `}
      >
        {label}
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* People Section                                                             */
/* -------------------------------------------------------------------------- */

function PeopleSection({
  darkMode,
  title,
  icon,
  emptyText,
  children,
}: {
  darkMode: boolean;
  title: string;
  icon: React.ReactNode;
  emptyText: string;
  children: React.ReactNode;
}) {
  const hasChildren = React.Children.count(children) > 0;

  return (
    <section className="mb-8">
      <SectionTitle
        title={title}
        icon={icon}
        darkMode={darkMode}
      />

      {hasChildren ? (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {children}
        </div>
      ) : (
        <div
          className={`
            rounded-2xl border p-6 text-center text-sm
            ${
              darkMode
                ? "border-white/10 bg-white/5 text-slate-400"
                : "border-slate-200 bg-slate-50 text-slate-500"
            }
          `}
        >
          {emptyText}
        </div>
      )}
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Person Card                                                                */
/* -------------------------------------------------------------------------- */

function PersonCard({
  darkMode,
  name,
  code,
  status,
  email,
  description,
}: {
  darkMode: boolean;
  name: string;
  code?: string | null;
  status?: string | null;
  email?: string | null;
  description?: string | null;
}) {
  return (
    <div
      className={`
        rounded-2xl border p-4 transition
        ${
          darkMode
            ? "border-white/10 bg-white/5 hover:bg-white/[0.07]"
            : "border-slate-200 bg-white hover:bg-slate-50"
        }
      `}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="truncate font-semibold">{name || "N/A"}</p>

          {code && (
            <p
              className={
                darkMode
                  ? "mt-1 text-xs text-slate-400"
                  : "mt-1 text-xs text-slate-500"
              }
            >
              {code}
            </p>
          )}
        </div>

        {status && (
          <span className="shrink-0 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-500">
            {status}
          </span>
        )}
      </div>

      {email && (
        <p className="mt-2 truncate text-xs text-slate-500">
          {email}
        </p>
      )}

      {description && (
        <p className="mt-2 text-xs text-slate-500">
          {description}
        </p>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Type Badge                                                                 */
/* -------------------------------------------------------------------------- */

function TypeBadge({
  label,
  className,
}: {
  label: string;
  className: string;
}) {
  return (
    <span
      className={`rounded-full px-4 py-2 text-xs font-semibold ${className}`}
    >
      {label}
    </span>
  );
}