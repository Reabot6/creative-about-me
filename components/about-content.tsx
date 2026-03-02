"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Volume2, VolumeX, ChevronDown, Rocket, Lightbulb, Code, Layers, Award, TrendingUp, Target, Star, Zap } from "lucide-react"
import { useRef, useState } from "react"
import Image from "next/image"

export function AboutContent() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isMuted, setIsMuted] = useState(true)
  const [isVideoExpanded, setIsVideoExpanded] = useState(false)
  const [expandedPhase, setExpandedPhase] = useState<number | null>(null)

  const phases = [
    {
      id: 0,
      year: "2020",
      title: "The Spark",
      subtitle: "Curiosity Turns to Code",
      description: "Started self-taught with CS50. No mentors, just tutorials, Stack Overflow, and late nights.",
      longStory: "My first 'Hello World' felt revolutionary. Every bug taught resilience. Built basic static sites and fell in love with problem-solving.",
      colors: { bg: "phase-blue", text: "phase-blue-text", accent: "from-blue-600 to-cyan-600" },
      skills: ["HTML/CSS", "JavaScript", "Git"],
      progress: 15,
      icon: Rocket,
      metric: { label: "First milestone", value: "CS50 Certificate" },
    },
    {
      id: 1,
      year: "2021",
      title: "Imposter Phase",
      subtitle: "Comparison & Doubt",
      description: "Felt behind everyone. Compared GitHub stars and wondered if I belonged.",
      longStory: "Saw others talk about advanced tools while I struggled with routes. Pushed through by building anyway — small wins built confidence.",
      colors: { bg: "phase-purple", text: "phase-purple-text", accent: "from-purple-600 to-pink-600" },
      skills: ["Node.js", "Express", "MongoDB", "REST APIs"],
      progress: 30,
      icon: Lightbulb,
      metric: { label: "Mindset shift", value: "Kept building" },
    },
    {
      id: 2,
      year: "2022",
      title: "The Hustle",
      subtitle: "Projects & First Freelance",
      description: "Built everything: clones, tools, bad code — learned by breaking things.",
      longStory: "Took low-paying gigs for experience. Delivered first client sites (e-commerce, portfolios). Understood real-world deadlines and user needs.",
      colors: { bg: "phase-amber", text: "phase-amber-text", accent: "from-amber-600 to-orange-600" },
      skills: ["React", "PostgreSQL", "Docker basics", "Freelance delivery"],
      progress: 50,
      icon: Code,
      metric: { label: "First paid projects", value: "5+" },
    },
    {
      id: 3,
      year: "2023",
      title: "Architecture Focus",
      subtitle: "Code → Systems",
      description: "Shifted from writing code to designing reliable, scalable systems.",
      longStory: "Studied microservices, caching, queues. Realized great software survives load and teams — not just looks good in dev.",
      colors: { bg: "phase-teal", text: "phase-teal-text", accent: "from-teal-600 to-cyan-600" },
      skills: ["Microservices", "Redis", "System Design", "Performance"],
      progress: 70,
      icon: Layers,
      metric: { label: "Complex systems shipped", value: "Several" },
    },
    {
      id: 4,
      year: "2024",
      title: "Backend Specialist",
      subtitle: "Owning the Core",
      description: "Embraced backend as strength: APIs, auth, scale, reliability.",
      longStory: "Teams relied on me for production-grade backends. Optimized slow endpoints, handled auth securely, deployed reliably with Docker.",
      colors: { bg: "phase-indigo", text: "phase-indigo-text", accent: "from-indigo-600 to-violet-600" },
      skills: ["Advanced Node.js", "GraphQL", "Kubernetes basics", "CI/CD"],
      progress: 85,
      icon: Award,
      metric: { label: "Production uptime impact", value: "High-scale APIs" },
    },
    {
      id: 5,
      year: "2025–2026",
      title: "Impact & Legacy",
      subtitle: "Building What Matters",
      description: "Scaling SkillReformNG, launching SaaS MVPs, mentoring, client work in Nigeria.",
      longStory: "SkillReformNG connects skilled Nigerians to opportunities — real users, payments, scale challenges solved. Built PermitPal MVP (vendor compliance SaaS). Continued freelance (education, real estate, tools). Taught HTML basics to beginners. Exploring AI integrations. Still hungry.",
      colors: { bg: "phase-emerald", text: "phase-emerald-text", accent: "from-emerald-600 to-green-600" },
      skills: ["Full-Stack Scale", "Product Thinking", "Team/Mentoring", "AI Tools", "SaaS"],
      progress: 100,
      icon: TrendingUp,
      metric: { label: "Real users & impact", value: "100+ on SkillReformNG" },
    },
  ]

  return (
    <div ref={containerRef} className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden">
      {/* Hero Section */}
      <div className="relative border-b border-white/5 py-20 md:py-32 overflow-hidden">
        <div className="container mx-auto px-6 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            {/* Left: Text */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight">
                  The <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">Ascent</span>
                </h1>
                <p className="text-xl md:text-2xl text-white/80 mb-8 leading-relaxed">
                  From self-taught curiosity to backend systems that power real impact across Nigeria
                </p>
                <div className="flex gap-4">
                  <div className="px-6 py-3 bg-white/10 rounded-lg border border-white/20 backdrop-blur-sm">
                    <p className="text-sm opacity-80">6 Years Journey</p>
                    <p className="text-2xl font-bold">2020 — 2026</p>
                  </div>
                  <div className="px-6 py-3 bg-white/10 rounded-lg border border-white/20 backdrop-blur-sm">
                    <p className="text-sm opacity-80">Philosophy</p>
                    <p className="text-2xl font-bold">Still Shipping</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right: Video */}
            <motion.div
              className="cursor-pointer"
              onClick={() => setIsVideoExpanded(!isVideoExpanded)}
              animate={{ scale: isVideoExpanded ? 1 : 1 }}
              transition={{ duration: 0.6, type: "spring" }}
            >
              <div className="relative rounded-3xl overflow-hidden border border-white/20 shadow-2xl">
                <iframe
                  src={`https://www.youtube.com/embed/-xAKiAWbq58?autoplay=1&mute=${isMuted ? 1 : 0}&controls=0&loop=1&playlist=-xAKiAWbq58`}
                  className="w-full aspect-video"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                />
                <button
                  onClick={(e) => { e.stopPropagation(); setIsMuted(!isMuted) }}
                  className="absolute bottom-4 right-4 bg-black/70 hover:bg-black/90 rounded-full p-3 text-white transition backdrop-blur-md z-10"
                >
                  {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                </button>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="mt-16 text-center"
          >
            <ChevronDown className="mx-auto text-white/50" size={32} />
          </motion.div>
        </div>
      </div>

      {/* Timeline - The Ascent */}
      <div className="py-24 md:py-40 container mx-auto px-6 max-w-6xl space-y-32">
        {phases.map((phase, idx) => {
          const Icon = phase.icon
          const isExpanded = expandedPhase === phase.id
          const isEven = idx % 2 === 0

          return (
            <motion.div
              key={phase.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: false, amount: 0.2 }}
            >
              <div className={`grid md:grid-cols-2 gap-12 items-start ${!isEven && "md:grid-cols-2 md:[&>*:nth-child(1)]:order-2 md:[&>*:nth-child(2)]:order-1"}`}>
                {/* Content */}
                <div className="space-y-6">
                  <motion.div
                    whileHover={{ x: 10 }}
                    className="inline-flex items-center gap-3 mb-4"
                  >
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${phase.colors.accent} bg-opacity-20 border border-white/10`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-sm uppercase font-bold tracking-wider opacity-70">{phase.year}</span>
                  </motion.div>

                  <div>
                    <h2 className={`text-5xl md:text-6xl font-black mb-3 ${phase.colors.text}`}>
                      {phase.title}
                    </h2>
                    <p className="text-xl md:text-2xl font-light text-white/80 mb-6">
                      {phase.subtitle}
                    </p>
                  </div>

                  <p className="text-base md:text-lg leading-relaxed text-white/80">
                    {phase.description}
                  </p>

                  {/* Progress Bar */}
                  <div className="space-y-3 py-6 border-t border-white/10">
                    <div className="flex justify-between text-sm font-semibold opacity-80">
                      <span>Progress</span>
                      <span className={phase.colors.text}>{phase.progress}%</span>
                    </div>
                    <div className="h-2 bg-slate-700/50 rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full bg-gradient-to-r ${phase.colors.accent}`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${phase.progress}%` }}
                        transition={{ duration: 1.2, delay: 0.2 }}
                      />
                    </div>
                  </div>

                  {/* Expandable Content */}
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-6 pt-6 border-t border-white/10"
                    >
                      <p className="text-white/90 leading-relaxed">{phase.longStory}</p>

                      <div>
                        <h4 className="text-sm uppercase font-bold tracking-wider opacity-70 mb-4">Skills This Phase</h4>
                        <div className="flex flex-wrap gap-2">
                          {phase.skills.map((skill) => (
                            <motion.span
                              key={skill}
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              className={`px-4 py-2 rounded-lg border ${phase.colors.text} border-current/30 text-sm font-medium bg-white/5 backdrop-blur-sm`}
                            >
                              {skill}
                            </motion.span>
                          ))}
                        </div>
                      </div>

                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className={`p-6 rounded-2xl border border-white/10 bg-gradient-to-br ${phase.colors.accent} bg-opacity-5 backdrop-blur-sm`}
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <Star size={18} className={phase.colors.text} />
                          <p className="text-sm uppercase opacity-70">{phase.metric.label}</p>
                        </div>
                        <p className={`text-3xl font-black ${phase.colors.text}`}>{phase.metric.value}</p>
                      </motion.div>
                    </motion.div>
                  )}

                  <Button
                    onClick={() => setExpandedPhase(isExpanded ? null : phase.id)}
                    className={`bg-gradient-to-r ${phase.colors.accent} text-slate-950 font-bold hover:shadow-lg transition-all`}
                  >
                    {isExpanded ? "Show Less" : "Read Full Story"}
                    <Zap size={16} className="ml-2" />
                  </Button>
                </div>

                {/* Visual Element - Your Avatar */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                  className={`relative h-96 md:h-full rounded-3xl overflow-hidden border-2 ${phase.colors.text} border-opacity-30 group`}
                >
                  <Image
                    src="https://womansworthconference.wordpress.com/wp-content/uploads/2019/03/focus.jpg?w=768&h=563"
                    alt="Onimisi Adelza Adeolu"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity`} />
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${phase.colors.accent} opacity-0 group-hover:opacity-20 transition-opacity`}
                  />
                </motion.div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Closing Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="py-20 md:py-32 border-t border-white/5 text-center"
      >
        <h2 className="text-4xl md:text-5xl font-black mb-6 max-w-4xl mx-auto px-6">
          Still Climbing. Still <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Shipping</span>.
        </h2>
        <p className="text-lg text-white/70 max-w-2xl mx-auto px-6 leading-relaxed">
          6 years in — learning, shipping, mentoring. Focused on backend systems that solve real problems for real people in Nigeria and beyond. The ascent isn't over.
        </p>
      </motion.div>
    </div>
  )
}
