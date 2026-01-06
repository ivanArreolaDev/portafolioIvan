import { useMemo, useState } from "react"
import { Navbar } from "../components/Navbar"
import { ProjectCard } from "../components/ProjectCard"
import { Footer } from "../components/Footer"
import { ProjectModal } from "../components/ProjectModal"
import { Mail, MapPin } from "lucide-react"
import { profile, projects } from "../data/projects"

export default function Home() {
  const [selected, setSelected] = useState(null)

  const featured = useMemo(() => projects.filter((p) => p.featured), [])
  const others = useMemo(() => projects.filter((p) => !p.featured), [])

  const toCardProps = (p) => {
    const publicLink = (p.links && p.links[0]) || null
    const isNda = Boolean(p.disclaimer) || p.type?.toLowerCase().includes("nda")

    return {
      title: p.title,
      description: p.summary,
      technologies: p.stack,
      year: p.year,
      type: p.type,
      isNda,
      link: publicLink, // si tienes repo/landing pública por proyecto, mételo en p.links
      onOpenDetails: () => setSelected(p), // abre modal siempre (útil para NDA)
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar brand="Inicio" cvUrl="/cv.pdf" />

      <main className="flex-1">
        {/* Hero */}
        <section id="about" className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="max-w-4xl">
            <div className="mb-6">
              <span className="text-sm font-mono text-primary">Hola, soy</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-balance">
              {profile.name}
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed mb-8">
              {profile.summary}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-3 text-sm font-medium text-primary-foreground hover:opacity-90 transition"
                href="#contact"
              >
                <Mail className="mr-2 h-4 w-4" />
                Contactar
              </a>

              <a
                className="inline-flex items-center justify-center rounded-md border border-border bg-background px-4 py-3 text-sm font-medium hover:bg-muted/30 transition"
                href="#projects"
              >
                Ver proyectos
              </a>
            </div>

            <div className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>{profile.location} · Disponible para trabajos remotos</span>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="bg-muted/30 py-20 lg:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Proyectos</h2>
              <p className="text-lg text-muted-foreground max-w-2xl">
                Estos son algunos de mis projectos desarrollados.
              </p>
            </div>

            {/* Destacados */}
            {featured.length > 0 && (
              <div className="mb-12">
                <h3 className="text-xl font-semibold mb-4">Destacados</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {featured.map((p) => (
                    <ProjectCard key={p.slug} {...toCardProps(p)} />
                  ))}
                </div>
              </div>
            )}

            {/* Todos / Más proyectos */}
            <div>
              <h3 className="text-xl font-semibold mb-4">
                {featured.length > 0 ? "Más proyectos" : "Todos los proyectos"}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {(featured.length > 0 ? others : projects).map((p) => (
                  <ProjectCard key={p.slug} {...toCardProps(p)} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">¿Tienes un proyecto en mente?</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Estoy disponible para nuevos proyectos y oportunidades. No dudes en contactarme.
            </p>

            <a
              className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-3 text-sm font-medium text-primary-foreground hover:opacity-90 transition"
              href={`mailto:${profile.email}`}
            >
              <Mail className="mr-2 h-4 w-4" />
              Enviar mensaje
            </a>
          </div>
        </section>
      </main>

      <Footer profile={profile} />

      {/* Modal detalles */}
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </div>
  )
}
