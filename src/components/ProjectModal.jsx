import { X } from "lucide-react"
import { useEffect } from "react"

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onEsc = (e) => e.key === "Escape" && onClose()
    window.addEventListener("keydown", onEsc)
    return () => window.removeEventListener("keydown", onEsc)
  }, [onClose])

  if (!project) return null

  return (
    <div className="fixed inset-0 z-[100]">
      <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute inset-x-0 top-10 mx-auto w-[92%] max-w-3xl">
        <div className="rounded-xl border border-border bg-card text-card-foreground shadow-xl">
          <div className="flex items-start justify-between gap-4 p-6 border-b border-border">
            <div>
              <h3 className="text-2xl font-bold">{project.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {[project.type, project.year].filter(Boolean).join(" · ")}
              </p>
              {project.disclaimer && (
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {project.disclaimer}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-md hover:bg-muted/40 transition"
              aria-label="Cerrar"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="p-6 space-y-6 max-h-[70vh] overflow-auto">
            {project.summary && (
              <section>
                <h4 className="font-semibold mb-2">Resumen</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{project.summary}</p>
              </section>
            )}

            {Array.isArray(project.stack) && project.stack.length > 0 && (
              <section>
                <h4 className="font-semibold mb-2">Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center rounded-md bg-secondary text-secondary-foreground px-2 py-1 text-xs font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {Array.isArray(project.impact) && project.impact.length > 0 && (
              <section>
                <h4 className="font-semibold mb-2">Impacto</h4>
                <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                  {project.impact.map((it, idx) => <li key={idx}>{it}</li>)}
                </ul>
              </section>
            )}

            {Array.isArray(project.architecture) && project.architecture.length > 0 && (
              <section>
                <h4 className="font-semibold mb-2">Arquitectura</h4>
                <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                  {project.architecture.map((it, idx) => <li key={idx}>{it}</li>)}
                </ul>
              </section>
            )}

            {Array.isArray(project.challenges) && project.challenges.length > 0 && (
              <section>
                <h4 className="font-semibold mb-2">Retos y soluciones</h4>
                <div className="space-y-3">
                  {project.challenges.map((c, idx) => (
                    <div key={idx} className="rounded-lg border border-border p-4 bg-muted/20">
                      <p className="font-medium">{c.title}</p>
                      <p className="text-sm text-muted-foreground mt-1">{c.solution}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {Array.isArray(project.responsibilities) && project.responsibilities.length > 0 && (
              <section>
                <h4 className="font-semibold mb-2">Responsabilidades</h4>
                <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                  {project.responsibilities.map((it, idx) => <li key={idx}>{it}</li>)}
                </ul>
              </section>
            )}

            {Array.isArray(project.modules) && project.modules.length > 0 && (
              <section>
                <h4 className="font-semibold mb-2">Módulos</h4>
                <div className="space-y-3">
                  {project.modules.map((m, idx) => (
                    <div key={idx} className="rounded-lg border border-border p-4">
                      <p className="font-medium">{m.name}</p>
                      {Array.isArray(m.items) && (
                        <ul className="list-disc pl-5 mt-2 space-y-1 text-sm text-muted-foreground">
                          {m.items.map((it, j) => <li key={j}>{it}</li>)}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
