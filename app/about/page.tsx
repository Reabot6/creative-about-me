"use client"

import { Navigation } from "@/components/navigation"
import { AboutContent } from "@/components/about-content"
import { PageTransition } from "@/components/page-transition"

export default function AboutPage() {
  return (
    <PageTransition>
      <main className="min-h-screen">
        <Navigation />
        <AboutContent />
      </main>
    </PageTransition>
  )
}
