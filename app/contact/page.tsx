"use client"

import { Navigation } from "@/components/navigation"
import { ContactContent } from "@/components/contact-content"
import { PageTransition } from "@/components/page-transition"

export default function ContactPage() {
  return (
    <PageTransition>
      <main className="min-h-screen">
        <Navigation />
        <ContactContent />
      </main>
    </PageTransition>
  )
}
