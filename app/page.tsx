"use client"

import { HeroLanding } from "@/components/hero-landing"
import { useEffect, useState } from "react"

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <main className="min-h-screen overflow-hidden">
      <HeroLanding />
    </main>
  )
}
