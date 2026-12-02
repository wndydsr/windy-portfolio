import { Download } from "lucide-react"
import { Button } from "@/components/ui/button"
export default function Footer() {
  const currentYear = new Date().getFullYear()
  return <footer className="bg-[#14243D] text-white py-10">
    <div className="container mx-auto px-5 flex flex-col md:flex-row justify-between items-center gap-5">
      <div className="text-center md:text-left"><div className="text-xl font-bold">Windy<span className="text-[#9DB5D2]">.</span></div><p className="mt-2 text-[#C3D0DF] text-sm">Informatics Engineering Graduate · Indonesia</p></div>
      <div className="flex flex-col items-center md:items-end"><Button asChild variant="ghost" className="text-white hover:bg-white/10 hover:text-white mb-2"><a href="/Windy_CV.pdf" download>Download CV <Download className="ml-2 h-4 w-4" /></a></Button><p className="text-[#AABBD0] text-xs">© {currentYear} Windy Destiana Sari. All rights reserved.</p></div>
    </div>
  </footer>
}
