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

export default function ContactInformation({
  form,
  updateField,
}: Props) {
  const { darkMode } = useDashboardTheme();

  const inputClass = `h-11 w-full rounded-2xl border px-4 text-sm outline-none transition ${
    darkMode
      ? "border-white/10 bg-white/5 text-white placeholder:text-slate-400"
      : "border-slate-200 bg-white text-slate-900 placeholder:text-slate-400"
  }`;

  const textareaClass = `min-h-[120px] w-full rounded-2xl border px-4 py-3 text-sm outline-none transition resize-none ${
    darkMode
      ? "border-white/10 bg-white/5 text-white placeholder:text-slate-400"
      : "border-slate-200 bg-white text-slate-900 placeholder:text-slate-400"
  }`;

  const labelClass = "mb-2 block text-sm font-medium";

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

      {/* Primary Phone */}

      <div>
        <label className={labelClass}>
          Primary Phone <span className="text-red-500">*</span>
        </label>

        <input
          type="tel"
          className={inputClass}
          placeholder="+233 24 123 4567"
          value={form.phoneNumber}
          onChange={(e) =>
            updateField("phoneNumber", e.target.value)
          }
        />
      </div>

      {/* Secondary Phone */}

      <div>
        <label className={labelClass}>
          Secondary Phone
        </label>

        <input
          type="tel"
          className={inputClass}
          placeholder="+233 20 987 6543"
          value={form.phoneNumber2}
          onChange={(e) =>
            updateField("phoneNumber2", e.target.value)
          }
        />
      </div>

      {/* Email */}

      <div>
        <label className={labelClass}>
          Email Address
        </label>

        <input
          type="email"
          className={inputClass}
          placeholder="guardian@email.com"
          value={form.email}
          onChange={(e) =>
            updateField("email", e.target.value)
          }
        />
      </div>

      {/* Region */}

      <div>
        <label className={labelClass}>
          Region
        </label>

        <select
          className={inputClass}
          value={form.region}
          onChange={(e) =>
            updateField("region", e.target.value)
          }
        >
          <option value="">Select Region</option>
          <option>Greater Accra</option>
          <option>Ashanti</option>
          <option>Central</option>
          <option>Eastern</option>
          <option>Western</option>
          <option>Western North</option>
          <option>Volta</option>
          <option>Oti</option>
          <option>Northern</option>
          <option>North East</option>
          <option>Savannah</option>
          <option>Upper East</option>
          <option>Upper West</option>
          <option>Bono</option>
          <option>Bono East</option>
          <option>Ahafo</option>
        </select>
      </div>

      {/* City */}

      <div>
        <label className={labelClass}>
          City / Town
        </label>

        <input
          className={inputClass}
          placeholder="Kasoa"
          value={form.city}
          onChange={(e) =>
            updateField("city", e.target.value)
          }
        />
      </div>

      {/* Digital Address */}

      <div>
        <label className={labelClass}>
          Digital Address
        </label>

        <input
          className={inputClass}
          placeholder="GA-123-4567"
        />
      </div>

      {/* Residential Address */}

      <div className="md:col-span-2 xl:col-span-3">
        <label className={labelClass}>
          Residential Address
        </label>

        <textarea
          className={textareaClass}
          placeholder="Enter full residential address..."
          value={form.address}
          onChange={(e) =>
            updateField("address", e.target.value)
          }
        />
      </div>

    </div>
  );
}