"use client"

import { motion } from "framer-motion"
import ScrollAnimation from "@/components/homepage/scrollAnimation"

export default function HomePage() {
  return (
    <main className="relative overflow-hidden bg-slate-50">

      {/* Decorative Background Blobs */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-yellow-400 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl opacity-30"></div>
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-600 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl opacity-30"></div>

      {/* HERO SECTION */}
      <section
        className="relative h-screen flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: "url('/images/4.jpeg')" }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-slate-900/70"></div>

        {/* Glass Content */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 backdrop-blur-md bg-white/10 border border-white/20 p-10 md:p-16 rounded-3xl text-center text-white shadow-2xl max-w-3xl mx-6"
        >
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
            Excellence Begins Here
          </h1>

          <p className="mt-6 text-lg md:text-xl text-slate-200">
            Creche to JHS • Day & Boarding
          </p>

          <div className="mt-8">
            <button className="px-8 py-3 bg-yellow-400 text-slate-900 font-semibold rounded-full shadow-lg hover:scale-105 transition duration-300">
              Explore Our School
            </button>
          </div>
        </motion.div>
      </section>

      {/* WHY CHOOSE US SECTION */}
      <ScrollAnimation>
        <section className="relative py-28 px-6">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
              Why Choose Us?
            </h2>

            <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto">
              Competitive houses, excellent academic results, and disciplined leadership training.
            </p>

            {/* Feature Cards */}
            <div className="mt-16 grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Academic Excellence",
                  desc: "Consistently outstanding results with innovative teaching methods."
                },
                {
                  title: "Leadership Training",
                  desc: "Structured programs that build discipline, confidence and integrity."
                },
                {
                  title: "Competitive Houses",
                  desc: "Encouraging teamwork, resilience and school spirit."
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition duration-300 border border-slate-100"
                >
                  <h3 className="text-xl font-semibold text-indigo-900">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-slate-600">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </ScrollAnimation>

    </main>
  )
}
