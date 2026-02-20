


"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { useSwipeable } from "react-swipeable"
import Navbar from "@/components/homepage/navbar"

type MediaType = "image" | "video"
type Category = "All" | "Events" | "Academics" | "Sports" | "Uniforms"

interface MediaItem {
  src: string
  type: MediaType
  category: Category
  caption: string
}

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All")
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [slideshow, setSlideshow] = useState(false)

  const media: MediaItem[] = [
    { src: "/images/1.jpeg", type: "image", category: "Sports", caption: "Inter-house competition" },
    { src: "/images/2.jpeg", type: "image", category: "Sports", caption: "Sports day" },
    { src: "/images/3.jpeg", type: "image", category: "Sports", caption: "Sports day" },
    { src: "/images/4.jpeg", type: "image", category: "Academics", caption: "Sports day" },
    { src: "/images/5.jpeg", type: "image", category: "Sports", caption: "Sports day" },
    { src: "/images/6.jpeg", type: "image", category: "Sports", caption: "Sports day" },
    { src: "/images/7.jpeg", type: "image", category: "Sports", caption: "" },
    { src: "/images/8.jpeg", type: "image", category: "Events", caption: "" },
    { src: "/images/9.jpeg", type: "image", category: "Events", caption: "" },
    { src: "/images/10.jpeg", type: "image", category: "Events", caption: "" },
    { src: "/images/11.jpeg", type: "image", category: "Events", caption: "" },
    { src: "/images/12.jpeg", type: "image", category: "Events", caption: "" },
    { src: "/images/13.jpeg", type: "image", category: "Events", caption: "" },
    { src: "/images/14.jpeg", type: "image", category: "Events", caption: "" },
    { src: "/images/15.jpeg", type: "image", category: "Events", caption: "" },
    { src: "/images/16.jpeg", type: "image", category: "Events", caption: "" },
    { src: "/images/17.jpeg", type: "image", category: "Academics", caption: "" },
    { src: "/images/18.jpeg", type: "image", category: "Academics", caption: "" },
    { src: "/images/19.jpeg", type: "image", category: "Academics", caption: "" },
    { src: "/images/20.jpeg", type: "image", category: "Academics", caption: "" },
    { src: "/images/22.jpeg", type: "image", category: "Academics", caption: "" },
    { src: "/images/23.jpeg", type: "image", category: "Academics", caption: "" },
    { src: "/images/24.jpeg", type: "image", category: "Academics", caption: "" },
    { src: "/images/24.jpeg", type: "image", category: "Academics", caption: "" },
    { src: "/images/24.jpeg", type: "image", category: "Academics", caption: "" },
    { src: "/images/26.jpeg", type: "image", category: "Events", caption: "" },
    { src: "/images/27.jpeg", type: "image", category: "Events", caption: "" },
    { src: "/images/28.jpeg", type: "image", category: "Events", caption: "" },
    { src: "/images/29.jpeg", type: "image", category: "Events", caption: "" },
    { src: "/images/30.jpeg", type: "image", category: "Sports", caption: "" },
    { src: "/images/31.jpeg", type: "image", category: "Events", caption: "" },
    { src: "/images/32.jpeg", type: "image", category: "Events", caption: "" },
    { src: "/images/34.jpeg", type: "image", category: "Sports", caption: "" },

    { src: "/images/37.jpeg", type: "image", category: "Uniforms", caption: "Monday uniform for girls" },
    { src: "/images/38.jpeg", type: "image", category: "Uniforms", caption: "Change over for girls on Mondays and Tuesdays" },
    { src: "/images/39.jpeg", type: "image", category: "Uniforms", caption: "Change over for boys on Mondays and Tuesdays" },
    // { src: "/images/3.jpeg", type: "image", category: "Uniforms", caption: "Monday uniform for girls" },
    { src: "/videos/36.mp4", type: "video", category: "Events", caption: "School cultural performance" },
    // { src: "/images/1.jpeg", category: "Events" },
    // { src: "/images/2.jpeg", category: "Academics" },
    // { src: "/images/3.jpeg", category: "Sports" },
    // { src: "/images/4.jpeg", category: "Events" },
    // { src: "/images/5.jpeg", category: "Academics" },
    // { src: "/images/6.jpeg", category: "Sports" },
    // { src: "/images/7.jpeg", category: "Events" },
    // { src: "/images/8.jpeg", category: "Academics" },
    // { src: "/images/9.jpeg", category: "Sports" },
  ]

  const filtered =
    selectedCategory === "All"
      ? media
      : media.filter((m) => m.category === selectedCategory)

  const nextSlide = () => {
    if (selectedIndex === null) return
    setSelectedIndex((prev) => (prev! + 1) % filtered.length)
  }

  const prevSlide = () => {
    if (selectedIndex === null) return
    setSelectedIndex((prev) =>
      prev! === 0 ? filtered.length - 1 : prev! - 1
    )
  }

  // Keyboard Navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (selectedIndex === null) return
      if (e.key === "Escape") setSelectedIndex(null)
      if (e.key === "ArrowRight") nextSlide()
      if (e.key === "ArrowLeft") prevSlide()
    }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [selectedIndex, filtered])

  // Slideshow
  useEffect(() => {
    if (!slideshow || selectedIndex === null) return
    const interval = setInterval(nextSlide, 3000)
    return () => clearInterval(interval)
  }, [slideshow, selectedIndex])

  const swipeHandlers = useSwipeable({
    onSwipedLeft: nextSlide,
    onSwipedRight: prevSlide,
    trackMouse: true,
  })

  return (
    <div className="font-sans text-gray-800 overflow-x-hidden">
    <Navbar />
    <main className="relative bg-slate-50 min-h-screen py-24 px-20 overflow-hidden">


       {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900">
            School Gallery
          </h1>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            Explore our vibrant academic life, sports achievements, and special events.
          </p>
        </div>

      {/* FILTER */}
      <div className="flex justify-center gap-4 mb-12 flex-wrap">
        {(["All", "Events", "Academics", "Sports", "Uniforms"] as Category[]).map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2 rounded-full ${
              selectedCategory === cat
                ? "bg-indigo-900 text-white"
                : "bg-white shadow"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* MASONRY */}
      <div className="columns-1 sm:columns-2 md:columns-3 gap-6 space-y-6">
        {filtered.map((item, index) => (
          <div
            key={index}
            className="relative break-inside-avoid rounded-2xl overflow-hidden shadow-lg cursor-pointer group"
            onClick={() => setSelectedIndex(index)}
          >
            {item.type === "image" ? (
              <Image
                src={item.src}
                alt={item.caption}
                width={600}
                height={800}
                className="w-full h-auto object-cover transition group-hover:scale-105 duration-500"
                placeholder="blur"
                blurDataURL="/images/1.jpeg"
                loading="lazy"
              />
            ) : (
              <video
                src={item.src}
                className="w-full rounded-2xl"
                muted
              />
            )}

            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
              <span className="text-white">View</span>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              {...swipeHandlers}
              className="relative max-w-6xl w-full text-center"
            >
              {/* Close */}
              <button
                onClick={() => setSelectedIndex(null)}
                className="absolute top-4 right-4 text-white text-2xl"
              >
                ✕
              </button>

              {/* Media */}
              {filtered[selectedIndex].type === "image" ? (
                <Image
                  src={filtered[selectedIndex].src}
                  alt="preview"
                  width={1200}
                  height={800}
                  className="rounded-xl object-contain w-full max-h-[80vh]"
                  priority
                />
              ) : (
                <video
                  src={filtered[selectedIndex].src}
                  controls
                  autoPlay
                  className="rounded-xl max-h-[80vh] w-full"
                />
              )}

              {/* Caption */}
              <p className="text-white mt-4">
                {filtered[selectedIndex].caption}
              </p>

              {/* Controls */}
              <div className="flex justify-center gap-6 mt-6">
                <button onClick={prevSlide} className="text-white text-xl">
                  ◀
                </button>
                <button
                  onClick={() => setSlideshow(!slideshow)}
                  className="text-white"
                >
                  {slideshow ? "Stop" : "Slideshow"}
                </button>
                <button onClick={nextSlide} className="text-white text-xl">
                  ▶
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
    </div>
        
  )
}