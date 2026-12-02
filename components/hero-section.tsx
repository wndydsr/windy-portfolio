"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Download, ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

export default function HeroSection() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) return null

  return (
    <section id="home" className="min-h-screen flex items-center pt-20 bg-[#F7F9FC]">
      <div className="container mx-auto px-5 py-16 md:py-24">
        <div className="grid md:grid-cols-[1.2fr_.8fr] items-center gap-12 lg:gap-20 max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }} className="space-y-7 text-center md:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D8E1EE] bg-white px-4 py-2 text-xs font-semibold tracking-[.12em] uppercase text-[#29466B]">
              <span className="h-2 w-2 rounded-full bg-[#547AA5]" /> D3 Informatics Engineering Graduate
            </div>
            <div className="space-y-4">
              <p className="text-sm font-semibold tracking-[.18em] uppercase text-[#547AA5]">Hello, I’m</p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-[#172B4D]">Windy Destiana Sari<span className="text-[#547AA5]">.</span></h1>
              <h2 className="text-xl md:text-2xl font-medium text-[#38516F]">Informatics Engineering Graduate</h2>
            </div>
            <p className="text-base md:text-lg leading-8 text-[#5D6B7D] max-w-2xl mx-auto md:mx-0">
              Lulusan D3 Teknik Informatika Politeknik Negeri Semarang dengan pengalaman dalam perancangan sistem, penyusunan kebutuhan, dokumentasi, dan pengerjaan proyek secara individu maupun tim.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start pt-1">
              <Button asChild className="bg-[#172B4D] hover:bg-[#29466B] text-white rounded-md px-6 py-6 shadow-sm">
                <Link href="#projects">Lihat Proyek <ArrowUpRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild variant="outline" className="border-[#AEBFD3] text-[#172B4D] hover:bg-[#EAF0F7] rounded-md px-6 py-6">
                <a href="/Windy_CV.pdf" download>Unduh CV <Download className="ml-2 h-4 w-4" /></a>
              </Button>
            </div>
            <div className="pt-4 flex flex-wrap gap-x-6 gap-y-2 justify-center md:justify-start text-sm text-[#65758A]">
              <span>IPK 3,86</span><span>•</span><span>Politeknik Negeri Semarang</span>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .6, delay: .15 }} className="flex justify-center md:justify-end">
            <div className="relative w-64 h-80 md:w-80 md:h-[420px] rounded-2xl bg-[#E4EBF3] p-3 shadow-xl shadow-[#172B4D]/10 border border-white">
              <div className="w-full h-full rounded-xl overflow-hidden bg-[#D9E3EF]">
                <img src="/images/windyporto.jpg" alt="Windy Destiana Sari" className="w-full h-full object-cover object-center" />
              </div>
              <div className="absolute -bottom-5 -left-7 hidden md:block bg-[#172B4D] text-white rounded-lg px-5 py-4 shadow-lg">
                <p className="text-xs uppercase tracking-widest text-[#B9C9DC]">Portfolio</p><p className="font-semibold">Projects & Experience</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
