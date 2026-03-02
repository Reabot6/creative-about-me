import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Reabot6 | Full-Stack Developer Portfolio",
  description:
    "Onimisi Adelza Adeolu - Senior Full-Stack Developer specializing in backend architecture, APIs, and scalable systems. 5+ years experience with Node.js, React, MongoDB, and Docker.",
  keywords: [
    "Full-Stack Developer",
    "Backend Developer",
    "Node.js",
    "React",
    "MongoDB",
    "API Development",
    "Microservices",
    "Docker",
    "DevOps",
    "System Architecture",
  ],
  authors: [{ name: "Onimisi Adelza Adeolu", url: "https://github.com/reabot6" }],
  openGraph: {
    title: "Reabot6 | Full-Stack Developer Portfolio",
    description:
      "Backend architect & systems engineer with 5+ years building scalable APIs, microservices, and full-stack solutions.",
    type: "website",
  },
  icons: {
    icon: "/icon.svg",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
