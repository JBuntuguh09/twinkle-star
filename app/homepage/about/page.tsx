"use client"

import { motion } from "framer-motion"
import ScrollAnimation from "@/components/homepage/scrollAnimation"

export default function AboutPage() {
  return (
    <section id="about" className="relative overflow-hidden bg-slate-50 py-20 sm:py-28 px-6">

      {/* Decorative Background Blobs */}
      <div className="absolute top-0 right-0 w-[350px] h-[350px] bg-yellow-400 rounded-full translate-x-1/3 -translate-y-1/3 blur-3xl opacity-30"></div>
      <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-purple-600 rounded-full -translate-x-1/3 translate-y-1/3 blur-3xl opacity-30"></div>

      <ScrollAnimation>
        <div className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl sm:text-5xl font-bold text-slate-900 mb-6">
              About Us
            </h3>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-6">
              Twinkle Star School is located at Kasoa Nyanyano Kakraba Road, adjacent Bernab Station.
              We provide quality education from Creche to Junior High School with both day and boarding facilities.
            </p>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Students are divided into competitive houses to promote leadership,
              discipline, teamwork and academic excellence.
            </p>

            <div className="mt-8">
              <button className="px-8 py-3 bg-indigo-900 text-white rounded-full shadow-lg hover:scale-105 transition duration-300">
                Learn More
              </button>
            </div>
          </motion.div>

          {/* Highlight Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl shadow-2xl p-10 border border-slate-100"
          >
            <h4 className="text-2xl font-semibold text-indigo-900 mb-6">
              Why Parents Choose Us
            </h4>

            <ul className="space-y-4 text-slate-600">
              <li>• Safe & supportive learning environment</li>
              <li>• Strong academic performance</li>
              <li>• Leadership & discipline training</li>
              <li>• Competitive house system</li>
              <li>• Day & Boarding facilities</li>
            </ul>
          </motion.div>

        </div>
      </ScrollAnimation>
    </section>
  )
}