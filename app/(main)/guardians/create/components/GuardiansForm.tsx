"use client";

import { useState } from "react";
import { Save, UserRound, Phone, Users, FileText } from "lucide-react";

import { useDashboardTheme } from "@/components/dashboard/dashboardTheme";
import MyButton from "@/components/ui/button";
import useRequests from "@/components/utils/UseRequests";

import PersonalInformation from "./PersonalInformation";
import ContactInformation from "./ContactInformation";
import GuardianInformation from "./GuardianInformation";
import StudentSelector from "./StudentSelector";
//import NotesCard from "./NotesCard";

export interface GuardianFormData {
  title: string;

  firstName: string;
  middleName?: string;
  lastName: string;

  gender: string;
  dateOfBirth?: string;

  phoneNumber: string;
  phoneNumber2?: string;

  email?: string;

  address?: string;
  city?: string;
  region?: string;

  occupation?: string;

  relationship: string;

  status: string;

  isPrimary: boolean;

  students: number[];

  notes?: string;
}

export default function GuardianForm() {
  const { darkMode } = useDashboardTheme();
  const { httpAuthPostAsync } = useRequests();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState<GuardianFormData>({
    title: "",

    firstName: "",
    middleName: "",
    lastName: "",

    gender: "",
    dateOfBirth: "",

    phoneNumber: "",
    phoneNumber2: "",

    email: "",

    address: "",
    city: "",
    region: "",

    occupation: "",

    relationship: "",

    status: "Active",

    isPrimary: false,

    students: [],

    notes: "",
  });

  const updateField = (key: keyof GuardianFormData, value: any) => {
    setForm((prev) => ({
      ...prev,

      [key]: value,
    }));
  };

  const submit = async () => {
    try {
      setLoading(true);

      const response = await httpAuthPostAsync("guardians", form);

      console.log(response);

      alert("Guardian created successfully");
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const cardClass = `
    rounded-3xl
    border
    p-6
    shadow-sm
    ${darkMode ? "border-white/10 bg-white/5" : "border-slate-200 bg-white"}
  `;

  return (
    <div className="space-y-6">
      {/* Personal Information */}

      <section className={cardClass}>
        <div className="mb-5 flex items-center gap-3">
          <div
            className="
rounded-2xl
bg-indigo-500/10
p-3
text-indigo-600
"
          >
            <UserRound />
          </div>

          <div>
            <h2 className="text-xl font-bold">Personal Information</h2>

            <p
              className="
text-sm
text-slate-500
"
            >
              Basic guardian details
            </p>
          </div>
        </div>

        <PersonalInformation form={form} updateField={updateField} />
      </section>

      {/* Contact Information */}

      <section className={cardClass}>
        <div className="mb-5 flex items-center gap-3">
          <div
            className="
rounded-2xl
bg-emerald-500/10
p-3
text-emerald-600
"
          >
            <Phone />
          </div>

          <div>
            <h2 className="text-xl font-bold">Contact Information</h2>

            <p
              className="
text-sm
text-slate-500
"
            >
              Phone, email and address
            </p>
          </div>
        </div>

        <ContactInformation form={form} updateField={updateField} />
      </section>

      {/* Guardian Information */}

      <section className={cardClass}>
        <div className="mb-5 flex items-center gap-3">
          <div
            className="
rounded-2xl
bg-orange-500/10
p-3
text-orange-600
"
          >
            <Users />
          </div>

          <div>
            <h2 className="text-xl font-bold">Guardian Information</h2>

            <p
              className="
text-sm
text-slate-500
"
            >
              Relationship and student assignment
            </p>
          </div>
        </div>

        <GuardianInformation form={form} updateField={updateField} />
      </section>

      {/* Students */}

      <section className={cardClass}>
        <StudentSelector form={form} updateField={updateField} />
      </section>

      {/* Notes */}

      <section className={cardClass}>
        <div className="mb-5 flex items-center gap-3">
          <div
            className="
rounded-2xl
bg-purple-500/10
p-3
text-purple-600
"
          >
            <FileText />
          </div>

          <h2 className="text-xl font-bold">Additional Notes</h2>
        </div>
{/* 
       // <NotesCard form={form} updateField={updateField} /> */}
      </section>

      {/* Actions */}

      <div
        className="
flex
justify-end
gap-3
pb-10
"
      >
        <MyButton variant="outline">Cancel</MyButton>

        <MyButton icon={<Save />} loading={loading} onClick={submit}>
          Create Guardian
        </MyButton>
      </div>
    </div>
  );
}
