'use client'

import React, { use } from 'react'
import Link from 'next/link'
import { getProject, getAllProjects } from '@/lib/projects'
import { ProjectImagesCarousel } from '@/components/project-images-carousel'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { MeshBackground } from '@/components/mesh-background'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { notFound } from 'next/navigation'

export default function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const project = getProject(id)

  if (!project) {
    notFound()
  }

  const allProjects = getAllProjects()
  const currentIndex = allProjects.findIndex(p => p.id === id)
  const previousProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null
  const nextProject = currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : null

  return (
    <main className="min-h-screen bg-background text-foreground">
      <MeshBackground />
      <Header />

      {/* Back Button */}
      <section className="py-6 px-4 bg-card/50 border-b border-border">
        <div className="max-w-5xl mx-auto">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-foreground/70 hover:text-blue-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Projects
          </Link>
        </div>
      </section>

      {/* Hero Section */}
      <section className="py-12 px-4 bg-card/30 md:py-14">
        <div className="max-w-5xl mx-auto">
          <div className="mb-6">
            <div className="inline-block px-3 py-1 bg-blue-500/20 text-blue-800 text-xs font-semibold rounded mb-3 border border-blue-500/30 dark:text-blue-300">
              {project.service}
            </div>
          </div>

          <div className="mb-8">
            <h1 className="text-5xl md:text-6xl font-bold mb-4 leading-tight">
              {project.title}
            </h1>
            <div className="w-12 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full mb-6" />
            <div className="w-full max-w-[1600px]">
              <ProjectImagesCarousel
                images={project.images}
                imageFit={project.imageFit}
                title={project.title}
              />
            </div>
            <p className="text-xl md:text-2xl text-foreground/70 leading-relaxed max-w-3xl">
              {project.longDescription}
            </p>
          </div>

        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Technologies Used</h2>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <div
                key={tech}
                className="px-3 py-1.5 bg-blue-500/10 border border-blue-500/30 text-blue-800 rounded-lg text-sm font-medium hover:bg-blue-500/20 transition-colors dark:text-blue-300"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Challenges & Solutions */}
      <section className="py-12 px-4 bg-card/50">
        <div className="max-w-5xl mx-auto">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold mb-6">Challenges</h2>
              <ul className="space-y-3">
                {project.challenges.map((challenge, index) => (
                  <li key={index} className="flex gap-4">
                    <span className="text-2xl font-bold text-blue-700 flex-shrink-0 dark:text-blue-400">
                      {index + 1}.
                    </span>
                    <span className="text-foreground/80 leading-relaxed">
                      {challenge}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-6">Solutions</h2>
              <ul className="space-y-3">
                {project.solutions.map((solution, index) => (
                  <li key={index} className="flex gap-4">
                    <span className="text-2xl font-bold text-cyan-700 flex-shrink-0 dark:text-cyan-400">
                      ✓
                    </span>
                    <span className="text-foreground/80 leading-relaxed">
                      {solution}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Results & Impact</h2>
          <div className="grid md:grid-cols-2 gap-5">
            {project.results.map((result, index) => (
              <div
                key={index}
                className="p-5 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20 rounded-lg hover:from-blue-500/15 hover:to-cyan-500/15 transition-colors"
              >
                <p className="text-foreground/80 leading-relaxed">{result}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      {project.testimonial && (
        <section className="py-12 px-4 bg-card/50">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-blue-900/20 to-cyan-900/20 border border-blue-500/20 rounded-lg p-8">
              <p className="text-2xl font-semibold mb-6 italic text-foreground/90">
                "{project.testimonial.quote}"
              </p>
              <div>
                <p className="font-semibold text-lg">{project.testimonial.author}</p>
                <p className="text-foreground/70">{project.testimonial.role}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Navigation to Other Projects */}
      <section className="py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            {previousProject && (
              <Link
                href={`/projects/${previousProject.id}`}
                className="group p-6 bg-card border border-border rounded-lg hover:border-blue-500/50 transition-colors"
              >
                <div className="flex items-center gap-3 mb-3 text-foreground/70 transition-colors group-hover:text-blue-700 dark:group-hover:text-blue-400">
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous Project</span>
                </div>
                <h3 className="text-lg font-semibold transition-colors group-hover:text-blue-700 dark:group-hover:text-blue-400">
                  {previousProject.title}
                </h3>
              </Link>
            )}

            {nextProject && (
              <Link
                href={`/projects/${nextProject.id}`}
                className="group p-6 bg-card border border-border rounded-lg hover:border-cyan-500/50 transition-colors md:col-start-2 md:justify-self-end"
              >
                <div className="flex items-center justify-end gap-3 mb-3 text-foreground/70 transition-colors group-hover:text-cyan-700 dark:group-hover:text-cyan-400">
                  <span>Next Project</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
                <h3 className="text-lg font-semibold text-right transition-colors group-hover:text-cyan-700 dark:group-hover:text-cyan-400">
                  {nextProject.title}
                </h3>
              </Link>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
