"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])
  const navLinks = [
    { name: "Home", href: "#home" }, { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" }, { name: "Skills", href: "#skills" },
    { name: "Certificate", href: "#certificate" }, { name: "Contact", href: "#contact" },
  ]
  return (
    <header className={cn("fixed top-0 w-full z-50 transition-all duration-300", scrolled ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-[#E3EAF2]" : "bg-[#F7F9FC]/90 backdrop-blur-sm")}>
      <div className="container mx-auto px-5 py-4 flex items-center justify-between">
        <Link href="/" className="text-lg font-bold tracking-tight text-[#172B4D]">Windy<span className="text-[#547AA5]">.</span></Link>
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map(link => <Link key={link.name} href={link.href} className="text-sm text-[#53657B] hover:text-[#172B4D] transition-colors font-medium">{link.name}</Link>)}
          <Button asChild className="bg-[#172B4D] hover:bg-[#29466B] text-white rounded-md"><Link href="#contact">Contact Me</Link></Button>
        </nav>
        <Button variant="ghost" size="icon" className="md:hidden text-[#172B4D]" onClick={() => setIsOpen(!isOpen)}>{isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}</Button>
      </div>
      {isOpen && <div className="md:hidden bg-white border-t border-[#E3EAF2] shadow-lg"><div className="container mx-auto px-5 py-4 flex flex-col gap-3">{navLinks.map(link => <Link key={link.name} href={link.href} className="text-[#53657B] hover:text-[#172B4D] py-2 font-medium" onClick={() => setIsOpen(false)}>{link.name}</Link>)}<Button asChild className="bg-[#172B4D] text-white"><Link href="#contact" onClick={() => setIsOpen(false)}>Contact Me</Link></Button></div></div>}
    </header>
  )
}
