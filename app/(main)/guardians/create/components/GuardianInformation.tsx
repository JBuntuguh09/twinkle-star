"use client";

import { GuardianFormData } from "./GuardiansForm";
import { useDashboardTheme } from "@/components/dashboard/dashboardTheme";

interface Props {
  form: GuardianFormData;
  updateField: (
    key: keyof GuardianFormData,
    value: any
  ) => void;
}

export default function GuardianInformation({
  form,
  updateField,
}: Props) {
  const { darkMode } = useDashboardTheme();

  const inputClass = `h-11 w-full rounded-2xl border px-4 text-sm outline-none transition ${
    darkMode
      ? "border-white/10 bg-white/5 text-white placeholder:text-slate-400"
      : "border-slate-200 bg-white text-slate-900 placeholder:text-slate-400"
  }`;

  const cardClass = `
      rounded-2xl
      border
      p-4
      ${
        darkMode
          ? "border-white/10 bg-white/5"
          : "border-slate-200 bg-slate-50"
      }
  `;

  const labelClass = "mb-2 block text-sm font-medium";

  return (
    <div className="space-y-6">

      {/* Relationship */}

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

        <div>
          <label className={labelClass}>
            Relationship
            <span className="text-red-500"> *</span>
          </label>

          <select
            className={inputClass}
            value={form.relationship}
            onChange={(e) =>
              updateField("relationship", e.target.value)
            }
          >
            <option value="">Select Relationship</option>

            <option>Father</option>
            <option>Mother</option>

            <option>Brother</option>
            <option>Sister</option>

            <option>Grandfather</option>
            <option>Grandmother</option>

            <option>Uncle</option>
            <option>Aunt</option>

            <option>Step Father</option>
            <option>Step Mother</option>

            <option>Foster Parent</option>

            <option>Legal Guardian</option>

            <option>Caretaker</option>

            <option>Other</option>
          </select>
        </div>

        <div>
          <label className={labelClass}>
            Status
          </label>

          <select
            className={inputClass}
            value={form.status}
            onChange={(e) =>
              updateField("status", e.target.value)
            }
          >
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </div>

      </div>

      {/* Guardian Options */}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">

        {/* Primary */}

        <div className={cardClass}>

          <div className="flex items-center justify-between">

            <div>

              <h3 className="font-semibold">
                Primary Guardian
              </h3>

              <p
                className={`mt-1 text-sm ${
                  darkMode
                    ? "text-slate-400"
                    : "text-slate-500"
                }`}
              >
                Main contact for the student.
              </p>

            </div>

            <input
              type="checkbox"
              checked={form.isPrimary}
              onChange={(e) =>
                updateField(
                  "isPrimary",
                  e.target.checked
                )
              }
              className="h-5 w-5"
            />

          </div>

        </div>

        {/* Emergency */}

        <div className={cardClass}>

          <div className="flex items-center justify-between">

            <div>

              <h3 className="font-semibold">
                Emergency Contact
              </h3>

              <p
                className={`mt-1 text-sm ${
                  darkMode
                    ? "text-slate-400"
                    : "text-slate-500"
                }`}
              >
                Can be contacted in emergencies.
              </p>

            </div>

            <input
              type="checkbox"
              checked={(form as any).isEmergencyContact ?? false}
              onChange={(e) =>
                updateField(
                  "isEmergencyContact" as any,
                  e.target.checked
                )
              }
              className="h-5 w-5"
            />

          </div>

        </div>

        {/* Lives With Student */}

        <div className={cardClass}>

          <div className="flex items-center justify-between">

            <div>

              <h3 className="font-semibold">
                Lives With Student
              </h3>

              <p
                className={`mt-1 text-sm ${
                  darkMode
                    ? "text-slate-400"
                    : "text-slate-500"
                }`}
              >
                Student currently lives here.
              </p>

            </div>

            <input
              type="checkbox"
              checked={(form as any).livesWithStudent ?? false}
              onChange={(e) =>
                updateField(
                  "livesWithStudent" as any,
                  e.target.checked
                )
              }
              className="h-5 w-5"
            />

          </div>

        </div>

      </div>

      {/* Employment */}

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

        <div>

          <label className={labelClass}>
            Employer
          </label>

          <input
            className={inputClass}
            placeholder="Company / Institution"
            value={(form as any).employer ?? ""}
            onChange={(e) =>
              updateField(
                "employer" as any,
                e.target.value
              )
            }
          />

        </div>

        <div>

          <label className={labelClass}>
            Work Address
          </label>

          <input
            className={inputClass}
            placeholder="Employer Address"
            value={(form as any).workAddress ?? ""}
            onChange={(e) =>
              updateField(
                "workAddress" as any,
                e.target.value
              )
            }
          />

        </div>

      </div>

    </div>
  );
}