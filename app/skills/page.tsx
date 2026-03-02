"use client"

import { Navigation } from "@/components/navigation"
import { SkillsContent } from "@/components/skills-content"
import { PageTransition } from "@/components/page-transition"

export default function SkillsPage() {
  return (
    <PageTransition>
      <main className="min-h-screen">
        <Navigation />
        <SkillsContent />
      </main>
    </PageTransition>
  )
}
