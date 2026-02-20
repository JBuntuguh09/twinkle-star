"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed w-full bg-white/90 backdrop-blur shadow z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="font-bold text-indigo-900">
          TWINKLE STAR SCHOOL
        </Link>

       <div className="hidden md:flex gap-8 font-medium ">
           <a href="#about" className="p-2 hover:bg-gray-100 hover:rounded-lg transition hover:shadow-lg hover:scale-105 hover:cursor-pointer">About</a>
           <a href="#gallery" className="p-2 hover:bg-gray-100 hover:rounded-lg transition hover:shadow-lg hover:scale-105 hover:cursor-pointer">Gallery</a>
           <a href="#mission-vision" className="p-2 hover:bg-gray-100 hover:rounded-lg transition hover:shadow-lg hover:scale-105 hover:cursor-pointer">Mission & Vision</a>
           <a href="#admission" className="p-2 hover:bg-gray-100 hover:rounded-lg transition hover:shadow-lg hover:scale-105 hover:cursor-pointer">Admission</a>
           <a href="#contact" className="p-2 hover:bg-gray-100 hover:rounded-lg transition hover:shadow-lg hover:scale-105 hover:cursor-pointer">Contact</a>
         </div>

        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
         <div className="md:hidden bg-white px-6 pb-6 space-y-4 text-sm font-medium hover:bg-gray-100 hover:rounded-lg transition hover:shadow-lg hover:scale-105 hover:cursor-pointer">
           <a href="/#about" onClick={() => setOpen(false)} className="block">About</a>
           <a href="/#gallery" onClick={() => setOpen(false)} className="block">Gallery</a>
           <a href="/#mission-vision" onClick={() => setOpen(false)} className="block">Mission & Vision</a>
           <a href="/#admission" onClick={() => setOpen(false)} className="block">Admission</a>
           <a href="/#contact" onClick={() => setOpen(false)} className="block">Contact</a>
         </div>
         )}
    </nav>
  );
}