"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export default function MissionVisionPage() {
  return (
    <div id="mission-vision" className="relative overflow-hidden bg-slate-50 min-h-screen">
      
      {/* Decorative Background Shapes */}
      <div className="absolute top-0 left-0 w-100 h-100 bg-yellow-400 rounded-full -translate-x-1/2 -translate-y-1/2 blur-2xl opacity-40"></div>
      <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-red-500 rounded-full -translate-x-1/3 translate-y-1/3 blur-2xl opacity-30"></div>
      <div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-purple-600 rounded-full translate-x-1/3 translate-y-1/3 blur-2xl opacity-30"></div>
      <div className="absolute bottom-0 left-1/2 w-[500px] h-[300px] bg-green-500 rounded-full -translate-x-1/2 translate-y-1/2 blur-2xl opacity-30"></div>

      <div className="relative z-10 container mx-auto px-6 py-20">

        {/* Logo */}
        {/* <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center mb-10"
        >
          <Image
            src="/logo.png"
            alt="School Logo"
            width={120}
            height={120}
            className="drop-shadow-xl"
          />
        </motion.div> */}

        {/* Vision Section */}
        <motion.section
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto mb-24"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 tracking-tight">
            Vision
          </h1>
          <p className="text-lg md:text-xl text-slate-700 leading-relaxed">
            To facilitate a thriving school community where all individuals can
            flourish and positively impact the world around them.
          </p>
        </motion.section>

        {/* Mission Section */}
        <motion.section
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto text-center"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-slate-900 mb-8 tracking-tight">
            Mission
          </h2>

          <p className="text-lg md:text-xl text-slate-700 mb-10 leading-relaxed">
            Enabling our learners to achieve their full potential today and
            empowering them to become the global leaders of tomorrow by:
          </p>

          <div className="grid md:grid-cols-2 gap-6 text-left">
            {[
              "Promoting an ambitious culture of learning and curiosity",
              "Placing wellbeing at the heart of daily endeavours",
              "Purposefully creating meaningful connections",
              "Proudly encouraging a sustainable lifestyle",
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-2xl transition duration-300 border border-slate-100"
              >
                <p className="text-slate-800 font-medium">{item}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

      </div>
    </div>
  )
}
