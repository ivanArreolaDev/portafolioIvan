import { ArrowUpRight, Lock } from "lucide-react"

export function ProjectCard({
  title,
  description,
  technologies = [],
  link,
  year,
  type,
  isNda,
  onOpenDetails,
}) {
  const clickable = Boolean(link) || Boolean(onOpenDetails)

  const CardInner = (
    <div className="h-full rounded-lg border border-border bg-card text-card-foreground transition-all hover:shadow-lg hover:border-primary/50">
      <div className="p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
              {title}
            </h3>

            {(type || year) && (
              <p className="mt-1 text-xs text-muted-foreground">
                {[type, year].filter(Boolean).join(" · ")}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            {isNda && (
              <span
                className="inline-flex items-center gap-1 rounded-md border border-border bg-muted/30 px-2 py-1 text-xs text-muted-foreground"
                title="Proyecto bajo NDA"
              >
                <Lock className="h-3.5 w-3.5" />
                NDA
              </span>
            )}

            {clickable && (
              <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
            )}
          </div>
        </div>

        <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center rounded-md bg-secondary text-secondary-foreground px-2 py-1 text-xs font-mono"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  )

  if (link) {
    return (
      <a href={link} target="_blank" rel="noopener noreferrer" className="group block">
        {CardInner}
      </a>
    )
  }

  if (onOpenDetails) {
    return (
      <button
        type="button"
        onClick={onOpenDetails}
        className="group block text-left w-full"
      >
        {CardInner}
      </button>
    )
  }

  return <div className="group block">{CardInner}</div>
}
