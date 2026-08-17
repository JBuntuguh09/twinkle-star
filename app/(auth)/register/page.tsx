"use client";

import { ArrowRight, Mail, Lock, Eye, EyeOff, User } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div>
      <h2 className="text-3xl font-bold mb-2">
        Create Account
      </h2>

      <p className="text-gray-500 mb-8">
        Sign up to get started
      </p>

      {/* NAME */}
      <div className="mb-5">
        <label className="text-sm font-medium text-gray-600">
          Full Name
        </label>

        <div className="flex items-center border rounded-lg mt-2 px-3 focus-within:border-blue-500 transition">
          <User className="text-gray-400 w-4 h-4" />

          <input
            type="text"
            placeholder="John Doe"
            className="w-full p-3 outline-none"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
      </div>

      {/* EMAIL */}
      <div className="mb-5">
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

      {/* PASSWORD */}
      <div className="mb-6">
        <label className="text-sm font-medium text-gray-600">
          Password
        </label>

        <div className="flex items-center border rounded-lg mt-2 px-3 focus-within:border-blue-500 transition">
          <Lock className="text-gray-400 w-4 h-4" />

          <input
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
            className="w-full p-3 outline-none"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <EyeOff className="w-4 h-4 text-gray-400" />
            ) : (
              <Eye className="w-4 h-4 text-gray-400" />
            )}
          </button>
        </div>
      </div>

      {/* REGISTER BUTTON */}
      <button className="flex items-center justify-center gap-2 w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition">
        Create Account
        <ArrowRight size={18} />
      </button>

      {/* LOGIN LINK */}
      <p className="text-center text-sm text-gray-500 mt-6">
        Already have an account?{" "}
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