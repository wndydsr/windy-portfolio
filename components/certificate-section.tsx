
"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Award, ExternalLink } from "lucide-react"

type Certificate = {
  title: string
  issuer: string
  year: string
  image: string
  pdf?: string
  verificationUrl?: string
  credential?: string
  validUntil?: string
}

const certificates: Certificate[] = [
  {
    title: "MikroTik Certified Network Associate (MTCNA)",
    issuer: "MikroTik",
    year: "2026",
    image: "/images/mtcna.png",
    credential: "2602NA8023",
    validUntil: "25 Februari 2029",
    verificationUrl: "https://mikrotik.com/certificates",
  },
  {
    title: "Career Essentials in Generative AI",
    issuer: "Microsoft & LinkedIn Learning",
    year: "2024",
    image: "/images/sertifikat-1.png",
    pdf: "/certificates/sertifikat1.pdf",
  },
  {
    title: "What is Generative AI?",
    issuer: "LinkedIn Learning",
    year: "2024",
    image: "/images/sertifikat-2.png",
    pdf: "/certificates/sertifikat2.pdf",
  },
  {
    title: "Database Design – Oracle Academy",
    issuer: "Oracle Academy",
    year: "2024",
    image: "/images/sertifikat-3.png",
    pdf: "/certificates/sertifikat3.pdf",
  },
  {
    title: "Database Programming with SQL",
    issuer: "Oracle Academy",
    year: "2024",
    image: "/images/sertifikat-4.png",
    pdf: "/certificates/sertifikat4.pdf",
  },
]

export default function CertificateSection() {
  const [selected, setSelected] = useState<Certificate | null>(null)

  return (
    <section id="certificate" className="py-20 bg-[#F3F6FA]">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#547AA5] mb-3">
            Achievements
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-[#172B4D]">
            Certificates
          </h2>
          <p className="mt-3 text-sm text-slate-600">
            Sertifikasi dan pelatihan yang telah saya selesaikan.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {certificates.map((cert, idx) => (
            <motion.button
              key={cert.title}
              type="button"
              whileHover={{ scale: 1.02, y: -4 }}
              onClick={() => setSelected(cert)}
              className="text-left relative rounded-2xl overflow-hidden bg-white shadow-sm border border-[#DCE4EE] group transition duration-300 flex flex-col"
            >
              <div className="relative h-48 w-full overflow-hidden bg-white flex items-center justify-center">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute top-3 right-3 bg-white rounded-full p-1.5 shadow-sm border border-[#E5EAF0]">
                  <Award className="w-5 h-5 text-[#547AA5]" />
                </span>
              </div>

              <div className="px-5 py-4 flex-1">
                <h3 className="text-base font-bold text-[#172B4D] mb-2 leading-snug">
                  {cert.title}
                </h3>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span>{cert.issuer}</span>
                  <span>{cert.year}</span>
                </div>
                {cert.credential && (
                  <p className="mt-3 text-xs font-medium text-[#42658D]">
                    Credential: {cert.credential}
                  </p>
                )}
                <p className="mt-3 text-xs font-semibold text-[#315B88]">
                  Lihat detail <span aria-hidden="true">→</span>
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1D33]/65 p-4 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-white text-[#172B4D] rounded-2xl p-5 md:p-6 max-w-2xl w-full relative shadow-xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-3 right-3 z-10 rounded-full bg-white p-2 text-slate-500 shadow-sm hover:text-red-500"
                onClick={() => setSelected(null)}
                aria-label="Tutup"
              >
                <X className="w-5 h-5" />
              </button>

              <img
                src={selected.image}
                alt={selected.title}
                className="w-full h-auto max-h-[60vh] object-contain rounded-xl mb-5"
              />

              <h3 className="font-bold text-xl mb-2">
                {selected.title}
              </h3>
              <p className="text-slate-500 text-sm">
                {selected.issuer}, {selected.year}
              </p>

              {selected.credential && (
                <div className="mt-4 space-y-2 text-sm text-slate-600">
                  <p>
                    <span className="font-semibold text-[#172B4D]">Nomor sertifikat:</span>{" "}
                    {selected.credential}
                  </p>
                  <p>
                    <span className="font-semibold text-[#172B4D]">Masa berlaku:</span>{" "}
                    3 tahun sejak tanggal penerbitan
                  </p>
                  <p>
                    <span className="font-semibold text-[#172B4D]">Berlaku sampai:</span>{" "}
                    {selected.validUntil}
                  </p>
                </div>
              )}

              <div className="mt-5 flex flex-wrap gap-3">
                {selected.pdf && (
                  <a
                    href={selected.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#17365D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#244B78]"
                  >
                    Lihat <ExternalLink className="w-4 h-4" />
                  </a>
                )}

                {selected.verificationUrl && (
                  <a
                    href={selected.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#17365D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#244B78]"
                  >
                    Verifikasi Sertifikat <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
