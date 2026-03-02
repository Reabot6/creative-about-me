"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, MapPin, MessageCircle, MessageSquare } from "lucide-react"
import Image from "next/image"

export function ContactContent() {
  const contactInfo = [
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "Direct Message",
      href: "https://wa.link/8r3ryv",
      color: "from-green-500 to-emerald-500",
      highlight: true,
    },
    {
      icon: Mail,
      label: "Email",
      value: "onimisiadeolu@gmail.com",
      href: "mailto:onimisiadeolu@gmail.com",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "@reabot6",
      href: "https://github.com/reabot6",
      color: "from-slate-700 to-slate-900",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Onimisi Adeolu",
      href: "https://linkedin.com/in/onimisi-adeolu",
      color: "from-blue-600 to-blue-800",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Nigeria",
      href: "#",
      color: "from-orange-500 to-red-500",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white py-24">
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Hero Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
            Let's <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">Connect</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            Have a project idea? Want to discuss backend architecture? Or just want to chat about tech? The fastest way to reach me is WhatsApp.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left: WhatsApp QR & Quick Links */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-8"
          >
            {/* WhatsApp Primary CTA */}
            <motion.div
              whileHover={{ y: -8 }}
              className="relative"
            >
              <Card className="overflow-hidden border-emerald-500/30 bg-gradient-to-br from-emerald-950/50 to-slate-900/50 backdrop-blur-sm p-8">
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white">
                      <MessageCircle size={24} />
                    </div>
                    <h2 className="text-3xl font-black">WhatsApp Me</h2>
                  </div>
                  <p className="text-white/80 mb-8 text-lg">
                    The fastest way to reach me. I respond within minutes during business hours.
                  </p>
                  <Button
                    asChild
                    className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold text-lg h-14 w-full hover:shadow-2xl hover:shadow-emerald-500/50 transition-all"
                  >
                    <a href="https://wa.link/8r3ryv" target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="mr-3" size={24} />
                      Open WhatsApp
                    </a>
                  </Button>
                  <p className="text-white/60 text-sm mt-6">+234 (click to open WhatsApp)</p>
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-transparent opacity-50" />
              </Card>
            </motion.div>

            {/* QR Code Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              whileHover={{ y: -4 }}
            >
              <Card className="overflow-hidden border-white/10 bg-white/5 backdrop-blur-sm p-8">
                <h3 className="text-lg font-bold text-white/90 mb-6 text-center">Scan with Your Phone</h3>
                <div className="bg-white p-6 rounded-2xl flex items-center justify-center">
                  <Image
                    src="/wa-qr-code.png"
                    alt="WhatsApp QR Code"
                    width={240}
                    height={240}
                    priority
                    className="w-48 h-48"
                  />
                </div>
                <p className="text-center text-white/60 text-sm mt-6">
                  Point your camera at the QR code to start a WhatsApp conversation
                </p>
              </Card>
            </motion.div>
          </motion.div>

          {/* Right: Other Contact Options */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold text-white mb-8">Other Ways to Reach</h2>

            {/* Contact Cards Grid */}
            <div className="space-y-4">
              {contactInfo.map((info, index) => {
                const Icon = info.icon
                return (
                  <motion.a
                    key={info.label}
                    href={info.href}
                    target={info.href.startsWith("http") && info.href !== "#" ? "_blank" : undefined}
                    rel={info.href.startsWith("http") && info.href !== "#" ? "noopener noreferrer" : undefined}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 * index }}
                    whileHover={{ x: 8, y: -4 }}
                    className="block group"
                  >
                    <Card className={`overflow-hidden border-white/10 bg-gradient-to-br ${info.color} bg-opacity-5 hover:bg-opacity-10 transition-all p-6 ${info.highlight ? "border-emerald-500/50 ring-1 ring-emerald-500/20" : ""}`}>
                      <div className="flex items-center gap-4">
                        <motion.div
                          className={`p-4 rounded-xl bg-gradient-to-br ${info.color} bg-opacity-15`}
                          whileHover={{ rotate: 12, scale: 1.1 }}
                        >
                          <Icon className="h-6 w-6 text-white" />
                        </motion.div>
                        <div className="flex-1">
                          <div className="text-xs uppercase font-bold text-white/60 mb-1 tracking-wider">
                            {info.label}
                            {info.highlight && <span className="ml-2 bg-emerald-500/30 px-2 py-1 rounded text-emerald-300">Primary</span>}
                          </div>
                          <div className="text-lg font-semibold text-white group-hover:text-white/90 transition">
                            {info.value}
                          </div>
                        </div>
                        <motion.div
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                          animate={{ x: [0, 4, 0] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          <MessageSquare size={20} className="text-white/60" />
                        </motion.div>
                      </div>
                    </Card>
                  </motion.a>
                )
              })}
            </div>

            {/* Availability */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="mt-8 p-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 backdrop-blur-sm"
            >
              <div className="flex items-start gap-3">
                <div className="relative flex h-3 w-3 mt-1 flex-shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-400"></span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">Currently Available</h3>
                  <p className="text-white/80 text-sm leading-relaxed">
                    Open to full-time backend roles, contract work, and exciting freelance projects. Quick response time via WhatsApp guaranteed.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Response Time */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-white/60 text-sm">
            Expected response time: <span className="text-emerald-400 font-bold">Within 15 minutes</span> during business hours
          </p>
        </motion.div>
      </div>
    </div>
  )
}
