"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import ScrollAnimation from "@/components/homepage/scrollAnimation"

export default function GalleryPage() {
  const images = [
    "/images/1.jpeg",
    "/images/2.jpeg",
    "/images/3.jpeg",
    "/images/4.jpeg",
    "/images/5.jpeg",
    "/images/6.jpeg",
  ]

  return (
    <main id="gallery" className="relative overflow-hidden bg-slate-50 py-24 px-6">

      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-[350px] h-[350px] bg-purple-500 rounded-full -translate-x-1/3 -translate-y-1/3 blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-yellow-400 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl opacity-20"></div>

      <ScrollAnimation>
        <div className="relative z-10 max-w-7xl mx-auto">

          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900">
              Our Gallery
            </h1>
            <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
              A glimpse into our vibrant school life, academic excellence, and memorable moments.
            </p>
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {images.map((img, index) => (
              <motion.div
                key={img}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
                viewport={{ once: true }}
                className="relative group overflow-hidden rounded-2xl shadow-lg"
              >
                <img
                  src={img}
                  alt="School Gallery"
                  className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                  <span className="text-white text-lg font-semibold">
                    View Image
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* See More Button */}
          <div className="mt-16 text-center">
            <Link href="/homepage/gallery/more">
              <button className="px-10 py-4 bg-indigo-900 text-white rounded-full shadow-lg hover:scale-105 transition duration-300">
                See More
              </button>
            </Link>
          </div>

        </div>
      </ScrollAnimation>
    </main>
  )
}