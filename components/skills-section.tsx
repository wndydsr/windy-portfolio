"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Database, FileText, Figma, Code2, Users, MessageSquare, Clock, Palette, Workflow } from "lucide-react"

const groups = [
  {
    title: "System & Data",
    description: "Dasar pengelolaan dan pemahaman sistem informasi.",
    icon: Workflow,
    skills: ["System Analysis (Basic)", "Database & SQL", "SDLC Fundamentals", "Frontend Development (Basic)"],
  },
  {
    title: "Design & Productivity Tools",
    description: "Perangkat yang pernah digunakan dalam proyek dan kegiatan.",
    icon: Figma,
    skills: ["Figma", "Canva", "CorelDRAW", "Microsoft Word", "Microsoft Excel (Basic)", "Microsoft PowerPoint"],
  },
  {
    title: "Professional Skills",
    description: "Kemampuan kerja yang dikembangkan melalui proyek dan kolaborasi.",
    icon: Users,
    skills: ["Teamwork", "Communication", "Time Management", "Problem Solving", "Adaptability", "Documentation"],
  },
]

export default function SkillsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  return (
    <section id="skills" ref={ref} className="py-20 bg-[#F3F6FA]">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}>
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#547AA5] mb-3">Capabilities</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#172B4D]">Skills & Tools</h2>
            <p className="mt-3 text-slate-600 leading-relaxed">Kemampuan yang saya gunakan dan kembangkan melalui pendidikan, pengalaman magang, serta pengerjaan proyek.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {groups.map((group, index) => {
              const Icon = group.icon
              return (
                <motion.div key={group.title} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: index * 0.12 }} className="bg-white border border-[#DCE4EE] rounded-2xl p-6 shadow-sm">
                  <div className="w-11 h-11 rounded-xl bg-[#EAF0F7] flex items-center justify-center text-[#24466F]"><Icon size={21} /></div>
                  <h3 className="mt-5 text-lg font-semibold text-[#172B4D]">{group.title}</h3>
                  <p className="mt-2 text-sm text-slate-500 leading-relaxed">{group.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.skills.map(skill => <span key={skill} className="px-3 py-1.5 rounded-full bg-[#F3F6FA] border border-[#E1E8F0] text-xs font-medium text-[#344B68]">{skill}</span>)}
                  </div>
                </motion.div>
              )
            })}
          </div>
          <p className="mt-5 text-xs text-slate-500">Catatan: tingkat kemampuan disesuaikan dengan pengalaman yang pernah digunakan; beberapa area masih terus saya pelajari.</p>
        </motion.div>
      </div>
    </section>
  )
}
