import { useEffect, useState } from "react"
import { Code2, Menu, X, Download, Moon, Sun } from "lucide-react"
import { useTheme } from "../hooks/useTheme"

export function Navbar({ cvUrl = "/cv.pdf", brand = "Inicio" }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setIsMenuOpen(false)
    }
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [])

  return (
    <nav className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#about" className="flex items-center gap-2">
            <Code2 className="h-6 w-6 text-primary" />
            <span className="font-mono text-lg font-semibold">{brand}</span>
          </a>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-6">
            <a href="#about" className="nav-link">Sobre mí</a>
            <a href="#projects" className="nav-link">Proyectos</a>
            <a href="#contact" className="nav-link">Contacto</a>

            {/* Toggle Dark */}
            <button
              onClick={toggleTheme}
              className="rounded-md border border-border p-2 hover:bg-muted/40 transition"
              aria-label="Cambiar tema"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <a
              href={cvUrl}
              download
              className="inline-flex items-center rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              <Download className="mr-2 h-4 w-4" />
              Descargar CV
            </a>
          </div>

          {/* Mobile button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            <a href="#about" className="block nav-link">Sobre mí</a>
            <a href="#projects" className="block nav-link">Proyectos</a>
            <a href="#contact" className="block nav-link">Contacto</a>

            <button
              onClick={toggleTheme}
              className="w-full inline-flex items-center justify-center gap-2 rounded-md border border-border px-3 py-2"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              Cambiar tema
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}
