"use client";

import { ArrowRight, Mail } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState("");

  return (
    <div>
      <h2 className="text-3xl font-bold mb-2">
        Forgot Password
      </h2>

      <p className="text-gray-500 mb-8">
        Enter your email and we'll send you a reset link
      </p>

      {/* EMAIL */}
      <div className="mb-6">
        <label className="text-sm font-medium text-gray-600">
          Email
        </label>

        <div className="flex items-center border rounded-lg mt-2 px-3 focus-within:border-blue-500 transition">
          <Mail className="text-gray-400 w-4 h-4" />

          <input
            type="email"
            placeholder="you@example.com"
            className="w-full p-3 outline-none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
      </div>

      {/* RESET BUTTON */}
      <button className="flex items-center justify-center gap-2 w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition">
        Send Reset Link
        <ArrowRight size={18} />
      </button>

      {/* BACK TO LOGIN */}
      <p className="text-center text-sm text-gray-500 mt-6">
        Remember your password?{" "}
        <Link
          href="/login"
          className="text-blue-600 hover:underline"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}