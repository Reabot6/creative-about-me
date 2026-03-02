"use client"

import type React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, MeshDistortMaterial } from "@react-three/drei"
import { Suspense, useRef, useState } from "react"
import * as THREE from "three"
import type { Mesh, Group } from "three"

function SystemNode({
  position,
  color,
  size,
  label,
  active,
  onClick,
  exploding,
  morphing,
  building,
}: {
  position: [number, number, number]
  color: string
  size: number
  label: string
  active: boolean
  onClick: () => void
  exploding: boolean
  morphing: boolean
  building: boolean
}) {
  const meshRef = useRef<Mesh>(null)
  const groupRef = useRef<Group>(null)
  const [particles, setParticles] = useState<THREE.Vector3[]>([])

  useFrame((state) => {
    if (!meshRef.current || !groupRef.current) return

    if (exploding) {
      // Explosion effect - break apart into particles
      meshRef.current.scale.x = THREE.MathUtils.lerp(meshRef.current.scale.x, 0.1, 0.1)
      meshRef.current.scale.y = THREE.MathUtils.lerp(meshRef.current.scale.y, 0.1, 0.1)
      meshRef.current.scale.z = THREE.MathUtils.lerp(meshRef.current.scale.z, 0.1, 0.1)
    } else if (morphing) {
      // Morph between different geometries
      meshRef.current.rotation.x = state.clock.elapsedTime * 2
      meshRef.current.rotation.y = state.clock.elapsedTime * 2
      meshRef.current.rotation.z = state.clock.elapsedTime * 2
      const scale = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.3
      meshRef.current.scale.setScalar(scale * size)
    } else if (building) {
      // Build effect - construct from bottom up
      const progress = (Math.sin(state.clock.elapsedTime * 2) + 1) / 2
      meshRef.current.scale.y = THREE.MathUtils.lerp(0.1, size, progress)
      meshRef.current.position.y = position[1] - size + size * progress
    } else if (active) {
      // Active pulsing
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.2
      meshRef.current.scale.setScalar(size * pulse * 1.3)
      meshRef.current.rotation.y = state.clock.elapsedTime * 1.5
    } else {
      // Normal floating
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.2
      meshRef.current.scale.setScalar(THREE.MathUtils.lerp(meshRef.current.scale.x, size, 0.1))
    }

    // Orbital connections when active
    if (active && groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.5
    }
  })

  return (
    <group ref={groupRef} position={position}>
      <mesh
        ref={meshRef}
        onClick={onClick}
        onPointerOver={(e) => {
          e.stopPropagation()
          if (meshRef.current) (meshRef.current as any).material.emissiveIntensity = 0.8
        }}
        onPointerOut={(e) => {
          e.stopPropagation()
          if (meshRef.current) (meshRef.current as any).material.emissiveIntensity = active ? 0.6 : 0.2
        }}
      >
        <dodecahedronGeometry args={[1, 0]} />
        <MeshDistortMaterial
          color={color}
          metalness={0.9}
          roughness={0.1}
          distort={active ? 0.6 : 0.3}
          speed={active ? 5 : 2}
          emissive={color}
          emissiveIntensity={active ? 0.6 : 0.2}
        />
      </mesh>

      {active && (
        <>
          {/* Orbital rings */}
          {[1.5, 2, 2.5].map((radius, i) => (
            <mesh key={i} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[radius, 0.02, 16, 100]} />
              <meshBasicMaterial color={color} transparent opacity={0.3} />
            </mesh>
          ))}

          {/* Data nodes orbiting */}
          {[0, 1, 2, 3].map((i) => (
            <mesh key={i} position={[Math.cos((i / 4) * Math.PI * 2) * 2, Math.sin((i / 4) * Math.PI * 2) * 2, 0]}>
              <sphereGeometry args={[0.1, 8, 8]} />
              <meshBasicMaterial color={color} />
            </mesh>
          ))}
        </>
      )}
    </group>
  )
}

function ParticleExplosion({
  origin,
  color,
  active,
}: { origin: [number, number, number]; color: string; active: boolean }) {
  const particlesRef = useRef<THREE.Points>(null)
  const velocities = useRef<THREE.Vector3[]>([])

  if (velocities.current.length === 0) {
    for (let i = 0; i < 100; i++) {
      velocities.current.push(
        new THREE.Vector3((Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2),
      )
    }
  }

  useFrame(() => {
    if (!particlesRef.current || !active) return
    const positions = particlesRef.current.geometry.attributes.position.array as Float32Array

    for (let i = 0; i < positions.length; i += 3) {
      positions[i] += velocities.current[i / 3].x * 0.05
      positions[i + 1] += velocities.current[i / 3].y * 0.05
      positions[i + 2] += velocities.current[i / 3].z * 0.05
    }

    particlesRef.current.geometry.attributes.position.needsUpdate = true
  })

  const positions = new Float32Array(100 * 3)
  for (let i = 0; i < 100; i++) {
    positions[i * 3] = origin[0]
    positions[i * 3 + 1] = origin[1]
    positions[i * 3 + 2] = origin[2]
  }

  if (!active) return null

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={100} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.05} color={color} transparent opacity={0.8} />
    </points>
  )
}

function DataFlow({ active, color }: { active: boolean; color: string }) {
  const points = useRef<THREE.Points>(null)

  useFrame((state) => {
    if (!points.current || !active) return
    points.current.rotation.y = state.clock.elapsedTime * 0.5
  })

  if (!active) return null

  const particleCount = 200
  const positions = new Float32Array(particleCount * 3)

  for (let i = 0; i < particleCount; i++) {
    const t = i / particleCount
    const angle = t * Math.PI * 8
    const radius = 3 + Math.sin(t * Math.PI * 4) * 0.5
    positions[i * 3] = Math.cos(angle) * radius
    positions[i * 3 + 1] = (t - 0.5) * 10
    positions[i * 3 + 2] = Math.sin(angle) * radius
  }

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={particleCount} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.08} color={color} transparent opacity={0.6} />
    </points>
  )
}

function SkillsScene() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [exploding, setExploding] = useState<string | null>(null)

  const handleNodeClick = (category: string) => {
    if (activeCategory === category) {
      setActiveCategory(null)
      setExploding(null)
    } else {
      // Trigger unique effect based on category
      if (category === "backend") {
        setExploding(category)
        setTimeout(() => setExploding(null), 2000)
      }
      setActiveCategory(category)
    }
  }

  const nodes = [
    {
      position: [-4, 0, 0] as [number, number, number],
      color: "#00d4ff",
      size: 1,
      label: "Backend",
      category: "backend",
    },
    {
      position: [0, 2, -3] as [number, number, number],
      color: "#ff00ff",
      size: 0.8,
      label: "Frontend",
      category: "frontend",
    },
    {
      position: [4, -0.5, 0] as [number, number, number],
      color: "#ffaa00",
      size: 0.9,
      label: "DevOps",
      category: "devops",
    },
    {
      position: [0, -2, 2] as [number, number, number],
      color: "#00ff88",
      size: 0.85,
      label: "Architecture",
      category: "architecture",
    },
  ]

  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={2} />
      <pointLight position={[-10, -10, -10]} intensity={0.8} color="#00d4ff" />
      <spotLight
        position={[0, 10, 0]}
        intensity={1}
        angle={0.3}
        penumbra={1}
        color={activeCategory ? nodes.find((n) => n.category === activeCategory)?.color : "#ffffff"}
      />

      {nodes.map((node) => (
        <SystemNode
          key={node.category}
          {...node}
          active={activeCategory === node.category}
          onClick={() => handleNodeClick(node.category)}
          exploding={exploding === node.category && node.category === "backend"}
          morphing={activeCategory === node.category && node.category === "frontend"}
          building={activeCategory === node.category && node.category === "devops"}
        />
      ))}

      {exploding === "backend" && <ParticleExplosion origin={[-4, 0, 0]} color="#00d4ff" active={true} />}

      {activeCategory === "architecture" && <DataFlow active={true} color="#00ff88" />}

      {/* Connection lines between nodes */}
      {activeCategory && (
        <>
          {nodes.map((node, i) =>
            nodes.slice(i + 1).map((otherNode, j) => (
              <line key={`${i}-${j}`}>
                <bufferGeometry>
                  <bufferAttribute
                    attach="attributes-position"
                    count={2}
                    array={new Float32Array([...node.position, ...otherNode.position])}
                    itemSize={3}
                  />
                </bufferGeometry>
                <lineBasicMaterial
                  color={
                    activeCategory === node.category || activeCategory === otherNode.category ? "#ffffff" : "#333333"
                  }
                  transparent
                  opacity={activeCategory === node.category || activeCategory === otherNode.category ? 0.5 : 0.1}
                />
              </line>
            )),
          )}
        </>
      )}

      <OrbitControls
        enableZoom={true}
        maxDistance={15}
        minDistance={5}
        autoRotate={!activeCategory}
        autoRotateSpeed={0.5}
      />
    </>
  )
}

export function SkillsContent() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [waveIndex, setWaveIndex] = useState<number | null>(null)

  const skillSets = {
    backend: {
      title: "Backend & Database",
      color: "#00d4ff",
      description: "Building scalable server architectures that handle millions of requests",
      skills: [
        { name: "Node.js", level: "Expert", years: "5+", description: "Event-driven backend systems & microservices" },
        { name: "Express.js", level: "Expert", years: "5+", description: "RESTful & GraphQL API architecture" },
        {
          name: "MongoDB",
          level: "Expert",
          years: "4+",
          description: "Document database design & aggregation pipelines",
        },
        { name: "PostgreSQL", level: "Advanced", years: "3+", description: "Complex queries, indexing & optimization" },
        { name: "Redis", level: "Advanced", years: "3+", description: "High-performance caching & pub/sub systems" },
      ],
    },
    frontend: {
      title: "Frontend Development",
      color: "#ff00ff",
      description: "Crafting intuitive interfaces with modern frameworks",
      skills: [
        {
          name: "React",
          level: "Advanced",
          years: "4+",
          description: "Component patterns, hooks & performance optimization",
        },
        {
          name: "Next.js",
          level: "Advanced",
          years: "3+",
          description: "SSR, SSG, API routes & full-stack architecture",
        },
        {
          name: "TypeScript",
          level: "Advanced",
          years: "4+",
          description: "Type-safe development & developer experience",
        },
        {
          name: "Tailwind CSS",
          level: "Advanced",
          years: "2+",
          description: "Utility-first design systems & responsive layouts",
        },
      ],
    },
    devops: {
      title: "DevOps & Infrastructure",
      color: "#ffaa00",
      description: "Automating deployment and managing cloud infrastructure",
      skills: [
        { name: "Docker", level: "Advanced", years: "3+", description: "Container orchestration & multi-stage builds" },
        { name: "AWS", level: "Intermediate", years: "2+", description: "EC2, S3, Lambda, RDS & cloud architecture" },
        {
          name: "CI/CD",
          level: "Advanced",
          years: "3+",
          description: "GitHub Actions, automated testing & deployments",
        },
        { name: "Nginx", level: "Intermediate", years: "2+", description: "Load balancing, caching & reverse proxy" },
      ],
    },
    architecture: {
      title: "Architecture & Design Patterns",
      color: "#00ff88",
      description: "System design and architectural decision-making",
      skills: [
        "Microservices Architecture",
        "RESTful API Design Patterns",
        "GraphQL Schema Design",
        "Database Schema Modeling",
        "Caching Strategies",
        "Real-time Systems (WebSocket)",
        "Authentication & Authorization",
        "Payment Integration",
        "API Documentation",
        "System Scalability",
      ],
    },
  }

  return (
    <div className="min-h-screen pt-24 pb-16 relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-auto z-0">
        <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
          <Suspense fallback={null}>
            <SkillsScene />
          </Suspense>
        </Canvas>
      </div>

      <div className="relative z-10 container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground">Technical Arsenal</h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl font-light leading-relaxed">
            5+ years engineering production systems. Click the 3D nodes to explore different skill domains.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          {Object.entries(skillSets).map(([key, category], index) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => setActiveCategory(activeCategory === key ? null : key)}
              className="group cursor-pointer"
            >
              <div
                className={`p-8 rounded-3xl backdrop-blur-xl border-2 transition-all duration-500 ${
                  activeCategory === key
                    ? "bg-background/80 border-[var(--cat-color)] shadow-2xl shadow-[var(--cat-color)]/20 scale-105"
                    : "bg-background/40 border-primary/20 hover:border-[var(--cat-color)] hover:bg-background/60"
                }`}
                style={{ "--cat-color": category.color } as React.CSSProperties}
              >
                <div className="flex items-start justify-between mb-4">
                  <h2 className="text-3xl font-bold text-foreground">{category.title}</h2>
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: category.color, boxShadow: `0 0 20px ${category.color}` }}
                  />
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed">{category.description}</p>

                <AnimatePresence>
                  {activeCategory === key && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-3 mt-6 pt-6 border-t border-primary/10"
                    >
                      {Array.isArray(category.skills) && category.skills[0] && typeof category.skills[0] === "object"
                        ? (
                            category.skills as Array<{
                              name: string
                              level: string
                              years: string
                              description: string
                            }>
                          ).map((skill, i) => (
                            <motion.div
                              key={skill.name}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{
                                opacity: 1,
                                x: 0,
                                y:
                                  waveIndex !== null
                                    ? Math.sin((i - waveIndex) * 0.5) * 20 * Math.exp(-Math.abs(i - waveIndex) * 0.3)
                                    : 0,
                                rotateZ:
                                  waveIndex !== null
                                    ? Math.sin((i - waveIndex) * 0.5) * 10 * Math.exp(-Math.abs(i - waveIndex) * 0.4)
                                    : 0,
                                scale: waveIndex === i ? 1.05 : 1,
                              }}
                              transition={{
                                delay: i * 0.05,
                                y: { duration: 0.6, ease: "easeOut" },
                                rotateZ: { duration: 0.6, ease: "easeOut" },
                                scale: { duration: 0.3 },
                              }}
                              onClick={(e) => {
                                e.stopPropagation()
                                setWaveIndex(i)
                                setTimeout(() => setWaveIndex(null), 800)
                              }}
                              className="flex flex-col gap-1 p-4 rounded-xl bg-background/60 border border-primary/10 cursor-pointer hover:bg-background/80 transition-colors"
                            >
                              <div className="flex justify-between items-center">
                                <span className="font-bold text-foreground">{skill.name}</span>
                                <span
                                  className="text-xs font-mono px-2 py-1 rounded"
                                  style={{ backgroundColor: `${category.color}20`, color: category.color }}
                                >
                                  {skill.years}
                                </span>
                              </div>
                              <span className="text-sm text-muted-foreground font-medium">{skill.level}</span>
                              <p className="text-sm text-muted-foreground/80">{skill.description}</p>
                            </motion.div>
                          ))
                        : (category.skills as string[]).map((skill, i) => (
                            <motion.div
                              key={skill}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{
                                opacity: 1,
                                x: 0,
                                y:
                                  waveIndex !== null
                                    ? Math.sin((i - waveIndex) * 0.8) * 15 * Math.exp(-Math.abs(i - waveIndex) * 0.4)
                                    : 0,
                                scale: waveIndex === i ? 1.05 : 1,
                              }}
                              transition={{
                                delay: i * 0.03,
                                y: { duration: 0.5, ease: "easeOut" },
                                scale: { duration: 0.3 },
                              }}
                              onClick={(e) => {
                                e.stopPropagation()
                                setWaveIndex(i)
                                setTimeout(() => setWaveIndex(null), 700)
                              }}
                              className="flex items-center gap-3 cursor-pointer hover:translate-x-2 transition-transform"
                            >
                              <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: category.color }} />
                              <span className="text-foreground">{skill}</span>
                            </motion.div>
                          ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center text-muted-foreground/60 text-sm"
        >
          {activeCategory ? "Click the 3D node again to reset" : "Click any 3D node or card to see specialized skills"}
        </motion.div>
      </div>
    </div>
  )
}
