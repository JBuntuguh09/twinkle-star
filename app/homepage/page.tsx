"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Navbar from "@/components/homepage/navbar";
import HomePage from "./hero/page";
import GalleryPage from "./gallery/page";
import MissionVisionPage from "./mission-vision/page";
import AboutPage from "./about/page";

export default function TwinkleHomepage() {
  return (
    <div className="font-sans text-gray-800 overflow-x-hidden">
      <Navbar />
      <HomePage />
      <AboutPage />
      <MissionVisionPage/>
      {/* <Scoreboard /> */}
      <GalleryPage />
      {/* <Achievements />
      <Staff /> */}
      <AdmissionForm />
      <LocationMap />
      <Footer />
    </div>
  );
}

/* ================= NAVBAR ================= */

// function Navbar() {
//   const [menuOpen, setMenuOpen] = useState(false);

//   return (
//     <nav className="fixed w-full bg-white/95 backdrop-blur-md shadow z-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
//         <h1 className="text-lg sm:text-2xl font-bold text-indigo-900 leading-tight">
//           TWINKLE STAR SCHOOL
//         </h1>

//         <div className="hidden md:flex gap-8 font-medium">
//           <a href="#about">About</a>
//           <a href="#gallery">Gallery</a>
//           <a href="#achievements">Achievements</a>
//           <a href="#admission">Admission</a>
//           <a href="#contact">Contact</a>
//         </div>

//         <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
//           {menuOpen ? <X /> : <Menu />}
//         </button>
//       </div>

//       {menuOpen && (
//         <div className="md:hidden bg-white px-6 pb-6 space-y-4 text-sm font-medium">
//           <a href="#about" onClick={() => setMenuOpen(false)} className="block">About</a>
//           <a href="#gallery" onClick={() => setMenuOpen(false)} className="block">Gallery</a>
//           <a href="#achievements" onClick={() => setMenuOpen(false)} className="block">Achievements</a>
//           <a href="#admission" onClick={() => setMenuOpen(false)} className="block">Admission</a>
//           <a href="#contact" onClick={() => setMenuOpen(false)} className="block">Contact</a>
//         </div>
//       )}
//     </nav>
//   );
// }

/* ================= HERO ================= */

function Hero() {
  return (
    <section
      className="min-h-screen bg-cover bg-center flex items-center justify-center text-white relative px-4"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1588072432836-e10032774350')" }}
    >
      <div className="absolute inset-0 bg-indigo-900/70" />
      <div className="relative text-center max-w-4xl mt-20">
        <h2 className="text-3xl sm:text-5xl md:text-7xl font-extrabold leading-tight">
          Excellence Begins Here
        </h2>
        <p className="mt-4 sm:mt-6 text-base sm:text-xl">
          Creche to JHS • Day & Boarding
        </p>
        <button className="mt-8 sm:mt-10 px-6 sm:px-8 py-3 sm:py-4 bg-yellow-400 text-black rounded-xl sm:rounded-2xl font-semibold shadow-xl hover:scale-105 transition">
          Apply Now
        </button>
      </div>
    </section>
  );
}

/* ================= ABOUT ================= */

function About() {
  return (
    <section id="about" className="py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto">
      <h3 className="text-2xl sm:text-4xl font-bold text-indigo-900 mb-6">About Us</h3>
      <p className="text-base sm:text-lg leading-relaxed">
        Twinkle Star School is located at Kasoa Nyanyano Kakraba Road, adjacent Bernab Station.
        We provide quality education from Creche to Junior High School with both day and boarding facilities.
        Students are divided into competitive houses to promote leadership and excellence.
      </p>
    </section>
  );
}

/* ================= SCOREBOARD ================= */

function Scoreboard() {
  const houses = [
    { name: "Hibiscus", color: "bg-red-500", score: 85 },
    { name: "Lillies", color: "bg-yellow-400", score: 72 },
    { name: "Daizy", color: "bg-green-500", score: 91 },
  ];

  return (
    <section className="py-16 sm:py-24 bg-gray-50 px-4 sm:px-6">
      <h3 className="text-2xl sm:text-4xl font-bold text-center text-indigo-900 mb-8 sm:mb-12">House Scoreboard</h3>
      <div className="max-w-4xl mx-auto space-y-6">
        {houses.map((house, i) => (
          <div key={i}>
            <div className="flex justify-between mb-2 font-semibold text-sm sm:text-base">
              <span>{house.name}</span>
              <span>{house.score}%</span>
            </div>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${house.score}%` }}
              transition={{ duration: 1.5 }}
              className={`h-3 sm:h-4 rounded-full ${house.color}`}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

/* ================= GALLERY ================= */

function Gallery() {
  return (
    <section id="gallery" className="py-16 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto">
      <h3 className="text-2xl sm:text-4xl font-bold text-indigo-900 mb-8 sm:mb-12 text-center">Gallery</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {[1,2,3,4,5,6].map((img) => (
          <img
            key={img}
            src={`https://source.unsplash.com/600x400/?school,classroom,${img}`}
            className="rounded-xl sm:rounded-2xl shadow-lg hover:scale-105 transition w-full h-60 object-cover"
          />
        ))}
      </div>
    </section>
  );
}

/* ================= ACHIEVEMENTS ================= */

function Achievements() {
  return (
    <section id="achievements" className="py-16 sm:py-24 bg-indigo-900 text-white px-4 sm:px-6">
      <h3 className="text-2xl sm:text-4xl font-bold text-center mb-8 sm:mb-12">Achievements</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto text-center">
        <AchievementCard title="95%" subtitle="BECE Pass Rate" />
        <AchievementCard title="10+" subtitle="Academic Awards" />
        <AchievementCard title="500+" subtitle="Graduated Students" />
      </div>
    </section>
  );
}

function AchievementCard({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="p-6 sm:p-8 bg-white/10 rounded-xl sm:rounded-2xl">
      <h4 className="text-2xl sm:text-3xl font-bold">{title}</h4>
      <p className="text-sm sm:text-base">{subtitle}</p>
    </div>
  );
}

/* ================= STAFF ================= */

function Staff() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto">
      <h3 className="text-2xl sm:text-4xl font-bold text-indigo-900 mb-8 sm:mb-12 text-center">Our Staff</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {["Head Teacher","Primary Coordinator","JHS Coordinator"].map((role, i) => (
          <div key={i} className="text-center bg-gray-50 p-6 sm:p-8 rounded-xl sm:rounded-2xl shadow">
            <img
              src="https://randomuser.me/api/portraits/men/32.jpg"
              className="w-24 h-24 sm:w-32 sm:h-32 mx-auto rounded-full mb-4 object-cover"
            />
            <h4 className="font-bold text-base sm:text-lg">{role}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ================= ADMISSION FORM ================= */

function AdmissionForm() {
  return (
    <section id="admission" className="py-16 sm:py-24 bg-gray-100 px-4 sm:px-6">
      <h3 className="text-2xl sm:text-4xl font-bold text-center text-indigo-900 mb-8 sm:mb-12">Online Admission Form</h3>
      <form className="max-w-3xl mx-auto bg-white p-6 sm:p-10 rounded-xl sm:rounded-2xl shadow-xl space-y-4 sm:space-y-6">
        <input className="w-full border p-3 sm:p-4 rounded-lg sm:rounded-xl text-sm sm:text-base" placeholder="Student Full Name" />
        <input className="w-full border p-3 sm:p-4 rounded-lg sm:rounded-xl text-sm sm:text-base" placeholder="Parent/Guardian Name" />
        <input className="w-full border p-3 sm:p-4 rounded-lg sm:rounded-xl text-sm sm:text-base" placeholder="Phone Number" />
        <select className="w-full border p-3 sm:p-4 rounded-lg sm:rounded-xl text-sm sm:text-base">
          <option>Select Class</option>
          <option>Creche</option>
          <option>Primary</option>
          <option>JHS</option>
        </select>
        <button className="w-full bg-indigo-900 text-white py-3 sm:py-4 rounded-lg sm:rounded-xl font-semibold hover:bg-indigo-800 transition">
          Submit Application
        </button>
      </form>
    </section>
  );
}

/* ================= MAP ================= */

function LocationMap() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6" id="contact">
      <h3 className="text-2xl sm:text-4xl font-bold text-indigo-900 text-center mb-8 sm:mb-12">Find Us</h3>
      <div className="max-w-6xl mx-auto rounded-xl sm:rounded-2xl overflow-hidden shadow-lg">
        <iframe
          src="https://www.google.com/maps?q=Kasoa+Nyanyano+Kakraba+Road&output=embed"
          className="w-full h-72 sm:h-96"
          loading="lazy"
        />
      </div>
    </section>
  );
}

/* ================= FOOTER ================= */

function Footer() {
  return (
    <footer className="bg-indigo-900 text-white py-8 sm:py-12 text-center px-4 space-y-3 text-sm sm:text-base">
      <p className="font-semibold">Kasoa Nyanyano Kakraba Road, Adjacent Bernab Station</p>
      <p>0543891971 • 0244714719</p>
      <p>araamansah@gmail.com • BOX MP1555 Accra</p>
    </footer>
  );
}
