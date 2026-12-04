
"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import {
  BriefcaseBusiness,
  Users,
  BookOpen,
  CalendarDays,
  Building2,
} from "lucide-react"

export default function OrganizationsSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="experience" ref={ref} className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#547AA5] mb-3">
            Experience
          </p>

          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#172B4D]">
            Pengalaman
          </h2>

          <p className="mt-3 text-slate-600 max-w-2xl leading-relaxed">
            Pengalaman profesional dan organisasi yang membentuk kemampuan
            saya dalam bekerja sama, berkomunikasi, serta menyelesaikan
            tanggung jawab.
          </p>

          <div className="mt-10 border-l-2 border-[#D7E1ED] ml-3 pl-7 relative space-y-8">

            {/* Internship Experience */}
            <div className="relative">
              <div className="absolute -left-[43px] top-0 w-8 h-8 rounded-full bg-[#EAF0F7] border border-[#D7E1ED] flex items-center justify-center text-[#24466F]">
                <BriefcaseBusiness size={16} />
              </div>

              <div className="bg-[#F8FAFC] border border-[#E1E8F0] rounded-2xl p-6 md:p-7">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#547AA5] mb-2">
                      Internship
                    </p>
                    <h3 className="text-xl font-semibold text-[#172B4D]">
                      UI/UX Designer Intern & Project PIC
                    </h3>

                    <p className="text-sm text-slate-600 mt-1 flex items-center gap-2">
                      <Building2 size={15} />
                      PT Vras Inrhema Rapha
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-2 text-xs font-medium text-[#385879] bg-[#EAF0F7] px-3 py-2 rounded-full w-fit">
                    <CalendarDays size={14} />
                    Agustus – Desember 2025
                  </span>
                </div>

                <p className="mt-5 text-sm text-slate-600 leading-relaxed">
                   Melaksanakan kegiatan magang sebagai UI/UX Designer sekaligus
                    Project PIC pada pengembangan sistem pengelolaan layanan laundry
                    sepatu dan penjualan produk berbasis web dan mobile di PT Vras
                    Inrhema Rapha.
                </p>

                <div className="mt-5">
                  <p className="text-sm font-semibold text-[#24466F] mb-2">
                    Tanggung Jawab
                  </p>
                    <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600 leading-relaxed">
                      <li>
                        Merancang desain antarmuka dan alur penggunaan sistem
                        berbasis web dan mobile menggunakan Figma.
                      </li>
                      <li>
                        Mengoordinasikan jadwal Sprint Planning dan Sprint Review
                        bersama anggota tim.
                      </li>
                      <li>
                        Berpartisipasi dalam menentukan estimasi Story Point
                        berdasarkan backlog pekerjaan.
                      </li>
                      <li>
                        Memantau dan mendokumentasikan backlog, Story Point,
                        serta estimasi pengerjaan sprint secara berkala
                        menggunakan Google Docs.
                      </li>
                      <li>
                        Berkoordinasi dengan anggota tim untuk memantau
                        perkembangan pekerjaan sesuai target proyek.
                      </li>
                    </ul>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {[
                    "Figma",
                    "UI/UX Design",
                    "Project Coordination",
                    "Agile/Scrum",
                    "Sprint Planning",
                    "Sprint Review",
                    "Backlog Management",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="text-xs font-medium text-[#385879] bg-[#EAF0F7] px-3 py-1.5 rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Organizational Experience */}
            <div className="relative">
              <div className="absolute -left-[43px] top-0 w-8 h-8 rounded-full bg-[#EAF0F7] border border-[#D7E1ED] flex items-center justify-center text-[#24466F]">
                <Users size={16} />
              </div>

              <div className="bg-[#F8FAFC] border border-[#E1E8F0] rounded-2xl p-6 md:p-7">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#547AA5] mb-2">
                      Organization
                    </p>
                    <h3 className="text-xl font-semibold text-[#172B4D]">
                      Himpunan Mahasiswa Elektro
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      Politeknik Negeri Semarang
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-2 text-xs font-medium text-[#385879] bg-[#EAF0F7] px-3 py-2 rounded-full w-fit">
                    <CalendarDays size={14} />
                    Mei 2024 – Mei 2025
                  </span>
                </div>

                <div className="mt-6 grid sm:grid-cols-2 gap-5">
                  <div>
                    <div className="flex items-center gap-2 text-[#24466F] font-semibold text-sm">
                      <BookOpen size={16} />
                      Staf Divisi Perpustakaan
                    </div>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      Berpartisipasi dalam kegiatan divisi serta membantu
                      pengelolaan dan penataan sumber daya organisasi.
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 text-[#24466F] font-semibold text-sm">
                      <Users size={16} />
                      Kepanitiaan Kegiatan
                    </div>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      Terlibat dalam kegiatan dan kepanitiaan, termasuk
                      membantu kebutuhan pelaksanaan serta koordinasi
                      bersama anggota tim.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  )
}
