"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsMenuOpen(false)
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-sm border-b border-primary-foreground/10">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="text-2xl font-bold text-primary-foreground">Cargohub Bulgaria</div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <button
              onClick={() => scrollToSection("about")}
              className="text-primary-foreground/90 hover:text-primary-foreground transition-colors"
            >
              За нас
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="text-primary-foreground/90 hover:text-primary-foreground transition-colors"
            >
              Услуги
            </button>
            <button
              onClick={() => scrollToSection("routes")}
              className="text-primary-foreground/90 hover:text-primary-foreground transition-colors"
            >
              Маршрути
            </button>
            <button
              onClick={() => scrollToSection("inquiry")}
              className="text-primary-foreground/90 hover:text-primary-foreground transition-colors"
            >
              Контакти
            </button>
            <Button onClick={() => scrollToSection("inquiry")} variant="secondary" size="sm">
              Запитване
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-primary-foreground" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-primary-foreground/10">
            <div className="flex flex-col gap-4">
              <button
                onClick={() => scrollToSection("about")}
                className="text-primary-foreground/90 hover:text-primary-foreground transition-colors text-left"
              >
                За нас
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="text-primary-foreground/90 hover:text-primary-foreground transition-colors text-left"
              >
                Услуги
              </button>
              <button
                onClick={() => scrollToSection("routes")}
                className="text-primary-foreground/90 hover:text-primary-foreground transition-colors text-left"
              >
                Маршрути
              </button>
              <button
                onClick={() => scrollToSection("inquiry")}
                className="text-primary-foreground/90 hover:text-primary-foreground transition-colors text-left"
              >
                Контакти
              </button>
              <Button onClick={() => scrollToSection("inquiry")} variant="secondary" size="sm" className="w-full">
                Запитване
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
