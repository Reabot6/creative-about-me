"use client"

import { Navigation } from "@/components/navigation"
import { ProjectsContent } from "@/components/projects-content"
import { PageTransition } from "@/components/page-transition"

export default function ProjectsPage() {
  return (
    <PageTransition>
      <main className="min-h-screen">
        <Navigation />
        <ProjectsContent />
      </main>
    </PageTransition>
  )
}
