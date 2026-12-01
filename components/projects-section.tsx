"use client"

import { useMemo, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import {
  ArrowUpRight,
  ExternalLink,
  X,
  Layers3,
  Monitor,
  Palette,
} from "lucide-react"

type ProjectCategory = "Web & System" | "UI/UX Design" | "Mobile & AI"

type Project = {
  id: number
  title: string
  eyebrow: string
  description: string
  fullDescription: string
  category: ProjectCategory
  tools: string[]
  image: string
  duration: string
  role: string
  contribution: string
  link?: string
  linkLabel?: string
  featured?: boolean
  conceptCover?: boolean
}

const projects: Project[] = [
  {
    id: 8,
    title: "Prinora Store",
    eyebrow: "Proyek Tugas Akhir",
    description:
      "Platform digital printing berbasis web untuk membantu pelanggan memilih produk cetak, mengatur spesifikasi pesanan, dan melakukan pemesanan secara online.",
    fullDescription:
      "Prinora Store merupakan platform pemesanan produk digital printing berbasis web dan PWA. Sistem ini dirancang untuk mendukung proses pemesanan cetak secara online, mulai dari pemilihan produk dan spesifikasi ukuran hingga pengelolaan pesanan. Platform juga dilengkapi Nora AI Assistant untuk membantu menjawab pertanyaan dan memberikan estimasi luas cetak.",
    category: "Web & System",
    tools: ["Next.js", "Laravel", "MySQL", "Gemini API", "Midtrans"],
    image: "/images/prinora.png",
    duration: "Proyek Tugas Akhir",
    role: "Pengembangan aplikasi web",
    contribution:
      "Terlibat dalam pengembangan platform digital printing, termasuk antarmuka aplikasi dan integrasi layanan backend untuk mendukung proses pemesanan.",
    link: "https://prinora.store",
    linkLabel: "Lihat Website",
    featured: true,
    conceptCover: true,
  },
  {
    id: 6,
    title: "Platform Riset dan Inovasi",
    eyebrow: "Proyek Tugas Akhir",
    description:
      "Platform digital untuk menampilkan produk riset dan inovasi serta mempertemukannya dengan pihak yang berpotensi memanfaatkan hasil riset.",
    fullDescription:
      "Proyek tugas akhir berupa platform informasi dan marketplace produk riset dan inovasi institusi. Platform ini dirancang untuk membantu publik mengenal produk riset, melihat informasi produk, dan membuka peluang pemanfaatan hasil inovasi.",
    category: "Web & System",
    tools: ["Next.js", "Laravel", "MySQL"],
    image: "/images/riset.png",
    duration: "Proyek Tugas Akhir",
    role: "Pengembangan proyek sistem",
    contribution:
      "Terlibat dalam pengembangan proyek platform riset dan inovasi. Rincian kontribusi teknis dapat ditambahkan lebih spesifik sesuai bagian yang kamu kerjakan.",
    featured: true,
    conceptCover: true,
  },
  {
    id: 7,
    title: "ShoesCare",
    eyebrow: "Pengalaman Magang · 2025",
    description:
      "Perancangan UI/UX sistem pengelolaan layanan laundry sepatu dan penjualan produk berbasis web dan mobile.",
    fullDescription:
      "Proyek selama magang di PT Vras Inrhema Rapha. Perancangan berfokus pada antarmuka dan alur penggunaan sistem untuk mendukung pengelolaan layanan laundry sepatu serta penjualan produk.",
    category: "UI/UX Design",
    tools: ["Figma", "UI/UX Design", "Prototyping"],
    image: "/images/project-shoescare-cover.svg",
    duration: "Agustus – Desember 2025",
    role: "UI/UX Designer Intern",
    contribution:
      "Membantu merancang antarmuka dan alur penggunaan sistem berdasarkan kebutuhan proyek, serta melakukan penyesuaian desain selama proses pengerjaan.",
    featured: true,
    conceptCover: true,
  },
  {
    id: 1,
    title: "Online Exam Platform",
    eyebrow: "Web Application",
    description: "Aplikasi web untuk pelaksanaan ujian online yang dibangun menggunakan Laravel.",
    fullDescription:
      "Aplikasi web untuk mendukung pelaksanaan ujian online. Berdasarkan deskripsi proyek, sistem mencakup autentikasi pengguna, bank soal, penilaian, dan penyajian hasil ujian.",
    category: "Web & System",
    tools: ["Laravel", "JavaScript", "PHP", "Figma"],
    image: "/images/exam.png",
    duration: "6 bulan",
    role: "Frontend & Backend Developer",
    contribution:
      "Pengembangan aplikasi ujian online pada sisi frontend dan backend sesuai ruang lingkup proyek.",
    link: "https://github.com/wndydsr/aplikasi-ujian-online",
    linkLabel: "Lihat GitHub",
  },
  {
    id: 2,
    title: "Facial Expression Detection App",
    eyebrow: "Mobile Application",
    description: "Aplikasi Flutter lintas platform untuk mendeteksi ekspresi wajah menggunakan model AI.",
    fullDescription:
      "Aplikasi mobile dan desktop berbasis Flutter yang memungkinkan pengguna mengunggah foto untuk mendeteksi ekspresi wajah menggunakan model TensorFlow Lite. Deteksi wajah menggunakan Google ML Kit.",
    category: "Mobile & AI",
    tools: ["Flutter", "TensorFlow Lite", "Google ML Kit", "Dart"],
    image: "/images/aitubes.png",
    duration: "2 minggu",
    role: "Mobile Developer · Frontend & AI Integration",
    contribution:
      "Mengerjakan antarmuka aplikasi Flutter dan integrasi fitur deteksi ekspresi wajah dengan model TensorFlow Lite.",
    link: "https://github.com/wndydsr/flutter-ai-expression",
    linkLabel: "Lihat GitHub",
  },
  {
    id: 3,
    title: "Bookstown",
    eyebrow: "UI/UX Design",
    description: "Desain UI/UX aplikasi toko buku online dengan fokus pada navigasi dan pengalaman pengguna.",
    fullDescription:
      "Perancangan antarmuka aplikasi toko buku online. Desain berfokus pada penyusunan tampilan dan navigasi agar pengguna dapat menjelajahi serta menemukan buku dengan lebih mudah.",
    category: "UI/UX Design",
    tools: ["Figma"],
    image: "/images/books.png",
    duration: "3 bulan",
    role: "UI/UX Designer",
    contribution: "Merancang antarmuka dan alur pengalaman pengguna untuk aplikasi Bookstown.",
    link: "https://www.figma.com/proto/jSxqhm7VsGQWisEW9Q5KWB/SuperShy_BooksTown?node-id=25-6&p=f&t=BPC52qNXvYoDEIGn-0&scaling=scale-down&content-scaling=fixed&page-id=25%3A2&starting-point-node-id=25%3A3",
    linkLabel: "Lihat Prototype",
  },
  {
    id: 4,
    title: "Flexy App",
    eyebrow: "UI/UX Design",
    description: "Desain antarmuka aplikasi pengelolaan ruang kerja fleksibel.",
    fullDescription:
      "Perancangan antarmuka aplikasi Flexy dengan fokus pada kemudahan penggunaan dan pengalaman pengguna dalam mengakses fitur pengelolaan ruang kerja.",
    category: "UI/UX Design",
    tools: ["Figma"],
    image: "/images/flexyapp.png",
    duration: "6 bulan",
    role: "UI/UX Designer",
    contribution: "Merancang tampilan antarmuka dan pengalaman pengguna untuk aplikasi Flexy.",
    link: "https://www.figma.com/proto/lwnoA9GxUdOjM9XEPhOlPV/flexyApp?node-id=100-97&p=f&t=rCrlNTL5snRJqv5Y-0&scaling=scale-down&content-scaling=fixed&page-id=27%3A25&starting-point-node-id=100%3A97&show-proto-sidebar=1",
    linkLabel: "Lihat Prototype",
  },
  {
    id: 5,
    title: "Personal Portfolio Website",
    eyebrow: "Personal Project",
    description: "Website portofolio responsif untuk menampilkan proyek, sertifikat, dan pengalaman.",
    fullDescription:
      "Website portofolio pribadi yang dibangun menggunakan Next.js dan Tailwind CSS untuk menampilkan proyek, sertifikat, serta pengalaman organisasi dan profesional.",
    category: "Web & System",
    tools: ["Next.js", "Tailwind CSS"],
    image: "/images/porto.png",
    duration: "Pengembangan berkelanjutan",
    role: "Developer & Designer",
    contribution: "Membangun dan mengelola website portofolio pribadi.",
    link: "https://windy-portfolio-tau.vercel.app",
    linkLabel: "Lihat Website",
  },
]

const filters = ["Semua", "Web & System", "UI/UX Design", "Mobile & AI"] as const
type Filter = (typeof filters)[number]

export default function ProjectsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.08 })
  const [activeFilter, setActiveFilter] = useState<Filter>("Semua")
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const visibleProjects = useMemo(
    () =>
      activeFilter === "Semua"
        ? projects
        : projects.filter((project) => project.category === activeFilter),
    [activeFilter],
  )

  return (
    <section id="projects" ref={ref} className="relative overflow-hidden bg-[#F5F8FC] py-20 md:py-24">
      <div className="pointer-events-none absolute -right-40 top-10 h-80 w-80 rounded-full bg-[#DCE9F8] blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-72 w-72 rounded-full bg-[#E8EFF8] blur-3xl" />

      <div className="container relative mx-auto max-w-7xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="mb-10 flex flex-col gap-5 md:mb-12 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D7E3F1] bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#42658D]">
              <Layers3 className="h-3.5 w-3.5" />
              Portofolio
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-[#142B49] md:text-4xl">
              Proyek Pilihan
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-600 md:text-base">
              Beberapa proyek yang pernah saya kerjakan, mulai dari pengembangan sistem hingga perancangan UI/UX.
            </p>
          </div>
          <div className="flex flex-wrap gap-2" aria-label="Filter proyek">
            {filters.map((filter) => {
              const selected = activeFilter === filter
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold transition md:text-sm ${
                    selected
                      ? "border-[#17365D] bg-[#17365D] text-white shadow-sm"
                      : "border-[#D9E2ED] bg-white text-slate-600 hover:border-[#8DA9C9] hover:text-[#17365D]"
                  }`}
                >
                  {filter}
                </button>
              )
            })}
          </div>
        </motion.div>

        <motion.div layout className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.28, delay: index * 0.035 }}
                className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E0E8F1] bg-white shadow-[0_8px_30px_rgba(20,43,73,0.045)] transition duration-300 hover:-translate-y-1 hover:border-[#B9CBE0] hover:shadow-[0_18px_45px_rgba(20,43,73,0.10)] ${
                  project.featured ? "md:col-span-1" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="relative block w-full overflow-hidden bg-[#EAF1F9] text-left"
                  aria-label={`Lihat detail ${project.title}`}
                >
                
                <div className="flex aspect-[16/10] items-center justify-center overflow-hidden bg-[#EDF3FA] p-2">
                  <img
                    src={project.image}
                    alt={
                      project.conceptCover
                        ? `Ilustrasi konsep ${project.title}`
                        : `Gambar proyek ${project.title}`
                    }
                    className="max-h-full max-w-full object-contain transition duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                  {project.conceptCover && (
                    <span className="absolute bottom-3 left-3 rounded-full border border-white/70 bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-[#526B89] shadow-sm backdrop-blur">
                      Ilustrasi konsep
                    </span>
                  )}
                  <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#17365D] opacity-0 shadow-sm transition group-hover:opacity-100">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.13em] text-[#6C85A2]">
                      {project.eyebrow}
                    </span>
                    <span className="rounded-full bg-[#EEF3F9] px-2.5 py-1 text-[10px] font-semibold text-[#3D5D80]">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#172F50] transition group-hover:text-[#315F91]">
                    {project.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{project.description}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tools.slice(0, 4).map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md border border-[#E4EAF1] bg-[#FAFCFE] px-2.5 py-1 text-[11px] font-medium text-slate-600"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#EDF1F5] pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#17365D] hover:text-[#4778AD]"
                    >
                      Lihat detail <ArrowUpRight className="h-4 w-4" />
                    </button>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(event) => event.stopPropagation()}
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 transition hover:text-[#17365D]"
                      >
                        {project.linkLabel ?? "Buka proyek"} <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0B1D33]/65 p-3 backdrop-blur-sm md:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSelectedProject(null)
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-dialog-title"
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Tutup detail proyek"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-600 shadow-sm transition hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="grid md:grid-cols-[1.05fr_0.95fr]">
                
                <div className="bg-[#EDF3FA] p-4 md:p-6">
                  <div className="flex min-h-[250px] items-center justify-center overflow-hidden rounded-xl border border-white bg-white p-2 shadow-sm md:min-h-[350px]">
                    <img
                      src={selectedProject.image}
                      alt={
                        selectedProject.conceptCover
                          ? `Ilustrasi konsep ${selectedProject.title}`
                          : selectedProject.title
                      }
                      className="max-h-[65vh] max-w-full object-contain"
                    />
                  </div>

                  {selectedProject.conceptCover && (
                    <p className="mt-3 text-xs leading-5 text-slate-500">
                      Gambar ini merupakan ilustrasi konsep untuk kebutuhan portofolio,
                      bukan tangkapan layar aplikasi.
                    </p>
                  )}
                </div>

                <div className="p-6 md:p-9">
                  <span className="inline-flex rounded-full bg-[#EEF3F9] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#42658D]">
                    {selectedProject.category}
                  </span>
                  <h3 id="project-dialog-title" className="mt-4 pr-8 text-2xl font-bold leading-tight text-[#172F50] md:text-3xl">
                    {selectedProject.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{selectedProject.fullDescription}</p>

                  <div className="mt-6 grid grid-cols-1 gap-4 border-y border-slate-100 py-5 sm:grid-cols-2">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                        <Monitor className="h-4 w-4" /> Periode
                      </div>
                      <p className="mt-1.5 text-sm font-medium text-[#263F5F]">{selectedProject.duration}</p>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                        <Palette className="h-4 w-4" /> Peran
                      </div>
                      <p className="mt-1.5 text-sm font-medium text-[#263F5F]">{selectedProject.role}</p>
                    </div>
                  </div>

                  <div className="mt-5">
                    <h4 className="text-sm font-bold text-[#203A5B]">Kontribusi</h4>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{selectedProject.contribution}</p>
                  </div>

                  <div className="mt-5">
                    <h4 className="text-sm font-bold text-[#203A5B]">Tools & teknologi</h4>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {selectedProject.tools.map((tool) => (
                        <span key={tool} className="rounded-lg border border-[#DCE6F1] bg-[#F7FAFD] px-3 py-1.5 text-xs font-medium text-[#48627F]">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    {selectedProject.link && (
                      <a
                        href={selectedProject.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#17365D] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#244B78]"
                      >
                        {selectedProject.linkLabel ?? "Buka proyek"} <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedProject(null)}
                      className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                    >
                      Tutup
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
