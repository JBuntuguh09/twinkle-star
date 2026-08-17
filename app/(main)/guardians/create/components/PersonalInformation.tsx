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

export default function PersonalInformation({
  form,
  updateField,
}: Props) {
  const { darkMode } = useDashboardTheme();

  const inputClass = `h-11 w-full rounded-2xl border px-4 text-sm outline-none transition ${
    darkMode
      ? "border-white/10 bg-white/5 text-white placeholder:text-slate-400"
      : "border-slate-200 bg-white text-slate-900 placeholder:text-slate-400"
  }`;

  const labelClass = "mb-2 block text-sm font-medium";

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">

      {/* Title */}

      <div>
        <label className={labelClass}>Title</label>

        <select
          className={inputClass}
          value={form.title}
          onChange={(e) => updateField("title", e.target.value)}
        >
          <option value="">Select Title</option>
          <option>Mr</option>
          <option>Mrs</option>
          <option>Miss</option>
          <option>Ms</option>
          <option>Dr</option>
          <option>Prof</option>
          <option>Rev</option>
        </select>
      </div>

      {/* First Name */}

      <div>
        <label className={labelClass}>First Name *</label>

        <input
          className={inputClass}
          placeholder="John"
          value={form.firstName}
          onChange={(e) =>
            updateField("firstName", e.target.value)
          }
        />
      </div>

      {/* Middle Name */}

      <div>
        <label className={labelClass}>Middle Name</label>

        <input
          className={inputClass}
          placeholder="Kwame"
          value={form.middleName}
          onChange={(e) =>
            updateField("middleName", e.target.value)
          }
        />
      </div>

      {/* Last Name */}

      <div>
        <label className={labelClass}>Last Name *</label>

        <input
          className={inputClass}
          placeholder="Mensah"
          value={form.lastName}
          onChange={(e) =>
            updateField("lastName", e.target.value)
          }
        />
      </div>

      {/* Gender */}

      <div>
        <label className={labelClass}>Gender *</label>

        <select
          className={inputClass}
          value={form.gender}
          onChange={(e) =>
            updateField("gender", e.target.value)
          }
        >
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
        </select>
      </div>

      {/* Date of Birth */}

      <div>
        <label className={labelClass}>Date of Birth</label>

        <input
          type="date"
          className={inputClass}
          value={form.dateOfBirth}
          onChange={(e) =>
            updateField("dateOfBirth", e.target.value)
          }
        />
      </div>

      {/* Occupation */}

      <div>
        <label className={labelClass}>Occupation</label>

        <input
          className={inputClass}
          placeholder="Teacher"
          value={form.occupation}
          onChange={(e) =>
            updateField("occupation", e.target.value)
          }
        />
      </div>

      {/* Nationality */}

      <div>
        <label className={labelClass}>Nationality</label>

        <input
          className={inputClass}
          placeholder="Ghanaian"
          onChange={() => {}}
        />
      </div>

    </div>
  );
}