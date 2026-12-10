import Link from 'next/link'
import { ProjectImageWindow } from '@/components/project-image-window'

interface ProjectCardProps {
  id: string
  title: string
  description: string
  service: string
  technologies: string[]
  image: string
  imageFit?: 'cover' | 'contain'
}

export function ProjectCard({
  id,
  title,
  description,
  service,
  technologies,
  image,
  imageFit,
}: ProjectCardProps) {
  return (
    <Link href={`/projects/${id}`}>
      <div className="bg-card border border-border rounded-lg overflow-hidden hover:border-blue-500/50 transition-colors group cursor-pointer h-full">
        <ProjectImageWindow
          image={image}
          imageFit={imageFit}
          title={title}
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="p-6">
          <div className="inline-block px-2 py-1 bg-blue-500/20 text-blue-800 text-xs font-semibold rounded mb-3 dark:text-blue-300">
            {service}
          </div>
          <h3 className="text-xl font-semibold mb-2 transition-colors group-hover:text-blue-700 dark:group-hover:text-blue-400">{title}</h3>
          <p className="text-foreground/70 mb-4 text-sm">{description}</p>
          <div className="flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="text-xs bg-foreground/5 border border-border px-2 py-1 rounded"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  )
}
