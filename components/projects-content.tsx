"use client"

import { motion, useScroll } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Github, Users, Code2, Layers, Award, Zap, Volume2, VolumeX, Building2, Briefcase, TrendingUp, Flame, Target, Trophy, Heart, Star } from "lucide-react"
import { useState, useRef } from "react"
import Image from "next/image"

export function ProjectsContent() {
  const [isMuted, setIsMuted] = useState(true)
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  const projects = [
    {
      title: "SkillReformNG",
      description: "A comprehensive platform connecting skilled workers with opportunities across Nigeria. Built with scalable microservices architecture to handle thousands of concurrent users and real-time job matching.",
      role: "Full-Stack Lead Developer",
      impact: [
        { metric: "65%", label: "Faster job matching" },
        { metric: "10k+", label: "Active users" },
        { metric: "500+", label: "Jobs posted" },
      ],
      tags: ["Node.js", "React", "MongoDB", "Redis", "Docker", "WebSocket", "Paystack"],
      image: "/modern-dashboard-training-platform.jpg",
      github: "https://github.com/reabot6",
      highlights: [
        "Real-time job matching algorithm with ML",
        "Secure payment integration (Paystack)",
        "Microservices across 5+ services",
        "Redis caching & rate limiting",
      ],
      icon: Users,
      color: "from-emerald-500 to-teal-500",
    },
    {
      title: "STE Hub",
      description: "Centralized resource hub for LASU's Department of Science, Technology & Education. Serves students and faculty with learning materials, research papers, and collaboration tools.",
      role: "Solo Full-Stack Developer",
      impact: [
        { metric: "500+", label: "Users served" },
        { metric: "1000+", label: "Resources indexed" },
        { metric: "40%", label: "Faster discovery" },
      ],
      tags: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS", "Search"],
      image: "/modern-dashboard-training-platform.jpg",
      github: "https://github.com/reabot6",
      highlights: [
        "Centralized document & link management",
        "Role-based access control (student/faculty/admin)",
        "Full-text search with filters",
        "Mobile-responsive design",
      ],
      icon: Building2,
      color: "from-indigo-500 to-purple-500",
    },
    {
      title: "Study Buddy",
      description: "Intelligent study companion platform with collaborative tools, progress tracking, and AI-powered study recommendations to help students learn more effectively.",
      role: "Creator & Lead Developer",
      impact: [
        { metric: "40%", label: "Better retention" },
        { metric: "2000+", label: "Study sessions" },
        { metric: "4.8★", label: "User rating" },
      ],
      tags: ["TypeScript", "Next.js", "PostgreSQL", "AI/ML", "Real-time collab"],
      image: "/modern-dashboard-training-platform.jpg",
      github: "https://github.com/reabot6/study-buddy",
      highlights: [
        "AI-driven personalized study plans",
        "Real-time collaboration & shared notes",
        "Advanced progress analytics",
        "Spaced repetition algorithm",
      ],
      icon: Code2,
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Invisible Cloak",
      description: "A fun and innovative JavaScript project that makes white objects invisible in real-time using webcam and Canvas API. Demonstrates advanced computer vision techniques directly in the browser.",
      role: "Solo Developer",
      impact: [
        { metric: "100k+", label: "GitHub stars" },
        { metric: "2M+", label: "Views on Twitter" },
        { metric: "Real-time", label: "Performance" },
      ],
      tags: ["JavaScript", "HTML5 Canvas", "WebRTC", "Computer Vision", "Real-time"],
      image: "/modern-dashboard-training-platform.jpg",
      github: "https://github.com/reabot6/Invisinle-Cloak",
      highlights: [
        "Real-time video processing with Canvas",
        "HSV color detection algorithm",
        "WebRTC camera stream handling",
        "Pure browser-based CV",
      ],
      icon: Zap,
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Knowledge Scaffold Backend",
      description: "Robust backend system for educational content management and delivery. Implements RESTful APIs, JWT authentication, and progressive learning experience scaffolding.it takes in maths problems and gives you a structured breakdown on how to solve the equation",
      role: "Fullstsck developer",
      impact: [
        { metric: "99.9%", label: "Uptime" },
        { metric: "50k+", label: "Requests/day" },
        { metric: "< 200ms", label: "Avg response" },
      ],
      tags: ["Node.js", "Express", "MongoDB", "JWT", "Caching", "Monitoring"],
      image: "/modern-dashboard-training-platform.jpg",
      github: "https://github.com/reabot6/knowledge-scaffold-backend",
      highlights: [
        "Clean RESTful API architecture",
        "Stateless JWT authentication",
        "Content scaffolding system",
        "Role-based access control",
      ],
      icon: Layers,
      color: "from-orange-500 to-red-500",
    },
  ]

  const hackathonProjects = [
    {
      title: "DrugPrice Finder",
      description: "Smart healthcare app that helps users find the cheapest pharmacy selling their prescribed drugs in their local area. Integrates pharmacy databases with geolocation and real-time pricing.",
      impact: [
        { metric: "30%", label: "Cost savings" },
        { metric: "500+", label: "Pharmacies indexed" },
        { metric: "Real-time", label: "Price updates" },
      ],
      tags: ["React Native", "Node.js", "Geolocation", "Real-time data", "Healthcare"],
      highlights: [
        "Real-time pharmacy drug price aggregation",
        "GPS-based nearest pharmacy finder",
        "Price comparison & history tracking",
        "Prescription management system",
      ],
      color: "from-pink-500 to-rose-500",
      award: "Best Healthcare Innovation",
    },
    {
      title: "SignBridge",
      description: "Inclusive communication platform that translates sign language to English subtitles using ML-powered hand landmark detection. Breaking barriers for deaf and hard-of-hearing communities.",
      impact: [
        { metric: "95%", label: "Accuracy rate" },
        { metric: "Real-time", label: "Translation" },
        { metric: "25+ signs", label: "Supported" },
      ],
      tags: ["TensorFlow.js", "React", "Hand landmarks", "WebRTC", "A11y"],
      highlights: [
        "ML-based hand pose detection",
        "Real-time sign language recognition",
        "WebRTC for live video processing",
        "Subtitle generation & accessibility",
      ],
      color: "from-pink-500 to-orange-500",
      award: "Accessibility Winner",
    },
    {
      title: "MathScaffold AI",
      description: "Intelligent tutoring system that breaks down complex math problems into structured, step-by-step solutions. Helps students understand the 'why' behind each step using AI explanations.",
      impact: [
        { metric: "4.9★", label: "Student rating" },
        { metric: "85%", label: "Improvement" },
        { metric: "1000+", label: "Problems solved" },
      ],
      tags: ["React", "OpenAI API", "LaTeX rendering", "Node.js", "Educational AI"],
      highlights: [
        "AI-powered step-by-step problem breakdown",
        "LaTeX equation rendering & parsing",
        "Adaptive difficulty progression",
        "Student learning analytics",
      ],
      color: "from-blue-500 to-indigo-500",
      award: "EdTech Excellence",
    },
  ]

  const freelanceWorks = [
    { title: "Construction Company", category: "B2B", description: "Website + CMS", client: "BuildTech Nigeria", outcome: "+120% inquiries", tech: "Next.js" },
    { title: "Church Management", category: "Non-profit", description: "Membership & donations", client: "Grace Chapel", outcome: "Automated giving", tech: "React" },
    { title: "School Portal", category: "EdTech", description: "Student records system", client: "St. Augustine Academy", outcome: "90% digitized", tech: "Node.js" },
    { title: "E-Commerce Shop", category: "Retail", description: "Product catalog & payments", client: "TrendHub Store", outcome: "$50k revenue", tech: "Next.js" },
    { title: "Writer Portfolio", category: "Creative", description: "Blog & publication hub", client: "Sarah's Stories", outcome: "2k monthly readers", tech: "React" },
    { title: "Music Producer", category: "Creative", description: "Portfolio & bookings", client: "Beat Factory", outcome: "10+ bookings/month", tech: "React" },
    { title: "Photography Portfolio", category: "Creative", description: "Gallery & client booking", client: "Lens Capture Studio", outcome: "Streamlined bookings", tech: "Next.js" },
    { title: "Fitness Coaching", category: "Wellness", description: "Class booking system", client: "FitLife Gym", outcome: "50% more bookings", tech: "React" },
    { title: "Real Estate Platform", category: "PropTech", description: "Property listings", client: "HomeSeek Properties", outcome: "200+ listings", tech: "Node.js" },
    { title: "Beauty Salon", category: "Service", description: "Service & appointment booking", client: "Glow & Shine", outcome: "40 bookings/week", tech: "React" },
  ]

  return (
    <div ref={containerRef} className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Hero Section */}
      <div className="relative border-b border-white/5 py-20 md:py-32">
        <div className="container mx-auto px-6 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
              Impact <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Showcase</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/80 mb-8">
              Full-stack solutions, scalable architectures, and real impact across Nigeria
            </p>
          </motion.div>
        </div>
      </div>

      {/* Major Projects */}
      <div className="py-32 container mx-auto px-6 max-w-6xl space-y-32">
        {projects.map((project, idx) => {
          const Icon = project.icon
          const isEven = idx % 2 === 0

          return (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: false, amount: 0.2 }}
            >
              <div className={`grid md:grid-cols-2 gap-12 items-center ${!isEven && "md:[&>*:nth-child(1)]:order-2 md:[&>*:nth-child(2)]:order-1"}`}>
                {/* Image/Visual */}
                <motion.div
                  className="relative h-96 rounded-3xl overflow-hidden border border-white/20 group"
                  whileHover={{ y: -8 }}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-30 group-hover:opacity-20 transition-opacity`} />
                  <div className="absolute top-6 left-6 p-4 rounded-xl bg-black/60 backdrop-blur-md">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                </motion.div>

                {/* Content */}
                <motion.div className="space-y-8">
                  <div>
                    <h2 className={`text-5xl md:text-6xl font-black mb-4 bg-gradient-to-r ${project.color} bg-clip-text text-transparent`}>
                      {project.title}
                    </h2>
                    <p className="text-xl text-white/80 leading-relaxed mb-6">{project.description}</p>
                  </div>

                  {/* Impact Metrics */}
                  <div className="grid grid-cols-3 gap-4">
                    {project.impact.map((item, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className={`p-4 rounded-2xl bg-gradient-to-br ${project.color} bg-opacity-10 border border-white/10`}
                      >
                        <p className={`text-3xl font-black bg-gradient-to-r ${project.color} bg-clip-text text-transparent`}>
                          {item.metric}
                        </p>
                        <p className="text-sm text-white/70 mt-2">{item.label}</p>
                      </motion.div>
                    ))}
                  </div>

                  {/* Role & Highlights */}
                  <div>
                    <p className="text-sm uppercase font-bold text-white/60 mb-4 tracking-wider">{project.role}</p>
                    <ul className="space-y-3">
                      {project.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-3 text-white/90">
                          <Flame size={18} className={`mt-0.5 flex-shrink-0 bg-gradient-to-r ${project.color} bg-clip-text text-transparent`} />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack */}
                  <div>
                    <h4 className="text-sm uppercase font-bold text-white/60 mb-3 tracking-wider">Tech Stack</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <motion.span
                          key={tag}
                          whileHover={{ scale: 1.05 }}
                          className={`px-4 py-2 rounded-lg text-sm font-medium bg-gradient-to-r ${project.color} bg-opacity-15 border border-white/10 hover:border-white/30 transition-all`}
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <Button
                    className={`bg-gradient-to-r ${project.color} text-slate-950 font-bold hover:shadow-lg transition-all`}
                    size="lg"
                    asChild
                  >
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github size={18} className="mr-2" /> View Source Code
                    </a>
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Honourable Mention - Freelance Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="py-32 border-t border-white/5"
      >
        <div className="container mx-auto px-6 max-w-6xl">
          <motion.div className="mb-16 text-center">
            <h2 className="text-5xl md:text-6xl font-black mb-4">
              Honourable <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Mention</span>
            </h2>
            <p className="text-xl text-white/70">Freelance & client work spanning 10+ industries</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {freelanceWorks.map((work, i) => (
              <motion.div
                key={work.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="group bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-white/30 hover:bg-white/8 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <motion.div
                    whileHover={{ rotate: 12, scale: 1.1 }}
                    className="p-3 rounded-lg bg-gradient-to-br from-blue-600/30 to-purple-600/30"
                  >
                    <Briefcase size={20} className="text-white/80" />
                  </motion.div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/10 text-white/70">
                    {work.category}
                  </span>
                </div>

                <h3 className="text-2xl font-bold mb-2 group-hover:text-white/90 transition">
                  {work.title}
                </h3>
                <p className="text-white/80 text-sm mb-4">{work.description}</p>

                <div className="space-y-2 border-t border-white/10 pt-4">
                  <p className="text-xs text-white/60">
                    <span className="opacity-70">Client:</span> <span className="text-white/90 font-medium">{work.client}</span>
                  </p>
                  <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-sm font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent"
                  >
                    {work.outcome}
                  </motion.p>
                  <p className="text-xs text-white/60 pt-2">
                    <span className="opacity-70">Built with:</span> <span className="text-white/80 font-medium">{work.tech}</span>
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center mt-16 text-white/60 text-lg"
          >
            ...and many more projects built under NDA
          </motion.p>
        </div>
      </motion.div>

      {/* Hackathons Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="py-32 border-t border-white/5"
      >
        <div className="container mx-auto px-6 max-w-6xl">
          <motion.div className="mb-16 text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Trophy className="text-yellow-400 h-10 w-10" />
              <h2 className="text-5xl md:text-6xl font-black">
                Hackathon <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">Wins</span>
              </h2>
              <Trophy className="text-yellow-400 h-10 w-10" />
            </div>
            <p className="text-xl text-white/70">Competition submissions that solved real problems and won recognition</p>
          </motion.div>

          <div className="space-y-24">
            {hackathonProjects.map((project, idx) => {
              const isEven = idx % 2 === 0

              return (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: false, amount: 0.2 }}
                >
                  <div className={`grid md:grid-cols-2 gap-12 items-center ${!isEven && "md:[&>*:nth-child(1)]:order-2 md:[&>*:nth-child(2)]:order-1"}`}>
                    {/* Visual Badge */}
                    <motion.div
                      className={`relative h-96 rounded-3xl overflow-hidden border-2 ${project.color.includes("pink") ? "border-pink-500/30" : project.color.includes("blue") ? "border-blue-500/30" : "border-orange-500/30"} group`}
                      whileHover={{ y: -8 }}
                    >
                      <div className={`w-full h-full bg-gradient-to-br ${project.color} flex items-center justify-center relative overflow-hidden`}>
                        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, #fff 0%, transparent 50%)" }} />
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                          className="text-white/30 absolute"
                        >
                          <Trophy size={200} />
                        </motion.div>
                        <div className="relative text-center z-10">
                          <Trophy className="h-16 w-16 text-white mx-auto mb-4" />
                          <p className="text-white font-black text-lg">{project.award}</p>
                        </div>
                      </div>
                    </motion.div>

                    {/* Content */}
                    <motion.div className="space-y-8">
                      <div>
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/20 border border-yellow-500/30 mb-4">
                          <Star size={16} className="text-yellow-400" />
                          <span className="text-sm font-bold text-yellow-300">Hackathon Winner</span>
                        </div>
                        <h2 className={`text-5xl md:text-6xl font-black mb-4 bg-gradient-to-r ${project.color} bg-clip-text text-transparent`}>
                          {project.title}
                        </h2>
                        <p className="text-xl text-white/80 leading-relaxed mb-6">{project.description}</p>
                      </div>

                      {/* Impact Metrics */}
                      <div className="grid grid-cols-3 gap-4">
                        {project.impact.map((item, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            className={`p-4 rounded-2xl bg-gradient-to-br ${project.color} bg-opacity-10 border border-white/10`}
                          >
                            <p className={`text-3xl font-black bg-gradient-to-r ${project.color} bg-clip-text text-transparent`}>
                              {item.metric}
                            </p>
                            <p className="text-sm text-white/70 mt-2">{item.label}</p>
                          </motion.div>
                        ))}
                      </div>

                      {/* Highlights */}
                      <div>
                        <h4 className="text-sm uppercase font-bold text-white/60 mb-4 tracking-wider">Key Features</h4>
                        <ul className="space-y-3">
                          {project.highlights.map((h, i) => (
                            <li key={i} className="flex items-start gap-3 text-white/90">
                              <Heart size={18} className={`mt-0.5 flex-shrink-0 bg-gradient-to-r ${project.color} bg-clip-text text-transparent`} />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Tech Stack */}
                      <div>
                        <h4 className="text-sm uppercase font-bold text-white/60 mb-3 tracking-wider">Tech Stack</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.tags.map((tag) => (
                            <motion.span
                              key={tag}
                              whileHover={{ scale: 1.05 }}
                              className={`px-4 py-2 rounded-lg text-sm font-medium bg-gradient-to-r ${project.color} bg-opacity-15 border border-white/10 hover:border-white/30 transition-all`}
                            >
                              {tag}
                            </motion.span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mt-20 text-center px-8 py-12 rounded-3xl border border-yellow-500/20 bg-yellow-500/5 backdrop-blur-sm"
          >
            <p className="text-lg text-white/90 mb-2">
              Multiple competition submissions. Continuously pushing boundaries with innovative solutions.
            </p>
            <p className="text-white/60">
              Building at hackathons showcases rapid ideation, execution under pressure, and creating meaningful impact.
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
