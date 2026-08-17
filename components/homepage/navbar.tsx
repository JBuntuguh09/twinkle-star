"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { href: "/#about", label: "About" },
    { href: "/#gallery", label: "Gallery" },
    { href: "/#mission-vision", label: "Mission & Vision" },
    { href: "/#admission", label: "Admission" },
    { href: "/#contact", label: "Contact" },
  ];

  return (
    <nav className="fixed z-50 w-full bg-white/90 shadow backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-lg font-bold text-indigo-900">
          TWINKLE STAR SCHOOL
        </Link>

        {/* Desktop menu */}
        <div className="hidden items-center gap-6 font-medium md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="cursor-pointer rounded-lg p-2 transition hover:scale-105 hover:bg-gray-100 hover:shadow-lg"
            >
              {link.label}
            </a>
          ))}

          <Link
            href="/login"
            className="rounded-lg bg-indigo-900 px-4 py-2 text-white transition hover:bg-indigo-800 hover:shadow-lg"
          >
            Login
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="rounded-lg p-2 transition hover:bg-gray-100 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden transition-all duration-300 md:hidden ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="space-y-2 border-t bg-white px-4 py-4 text-sm font-medium shadow-sm">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-3 transition hover:bg-gray-100"
            >
              {link.label}
            </a>
          ))}

          <Link
            href="/login"
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-lg bg-indigo-900 px-4 py-3 text-center text-white transition hover:bg-indigo-800"
          >
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
}