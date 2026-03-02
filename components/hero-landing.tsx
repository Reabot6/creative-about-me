"use client"

import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { OrbitControls, Stars } from "@react-three/drei"
import { Suspense, useRef, useState, useEffect } from "react"
import * as THREE from "three"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const solarSystems = [
  {
    name: "Portfolio Hub",
    displayName: "Milky Way - Your Universe",
    position: [0, 0, 0] as [number, number, number],
    sunColor: "#FDB813",
    planets: [
      { name: "Mercury", size: 0.4, color: "#8C7853", orbitRadius: 4, speed: 4.74, info: "About", link: "/about" },
      { name: "Venus", size: 0.9, color: "#FFC649", orbitRadius: 7, speed: 3.5, info: "Skills", link: "/skills" },
      { name: "Earth", size: 1, color: "#4A90E2", orbitRadius: 10, speed: 2.98, info: "Projects", link: "/projects" },
      { name: "Mars", size: 0.5, color: "#E27B58", orbitRadius: 15, speed: 2.41, info: "Contact", link: "/contact" },
    ],
    nebulaClouds: 3,
    starClusters: 2,
    comets: 2,
  },
  {
    name: "Earth-D32",
    displayName: "Welcome to Earth-D32 - Binary Experience Realm",
    position: [350, -80, -200] as [number, number, number],
    sunColor: "#FF6B35",
    secondarySunColor: "#9B59B6",
    planets: [
      { name: "Alpha Prime", size: 0.7, color: "#9B59B6", orbitRadius: 5, speed: 3.2, info: "5+ Years", link: "#" },
      { name: "Beta Station", size: 0.8, color: "#1ABC9C", orbitRadius: 8, speed: 2.8, info: "Full-Stack", link: "#" },
      { name: "Gamma Outpost", size: 0.6, color: "#E74C3C", orbitRadius: 12, speed: 2.1, info: "Backend", link: "#" },
      { name: "Delta Core", size: 0.9, color: "#F1C40F", orbitRadius: 16, speed: 1.8, info: "Innovation", link: "#" },
      { name: "Epsilon Nexus", size: 0.5, color: "#16A085", orbitRadius: 20, speed: 1.5, info: "Scale", link: "#" },
    ],
    nebulaClouds: 5,
    starClusters: 4,
    comets: 3,
    isBinarySystem: true,
  },
  {
    name: "Earth-F40",
    displayName: "Welcome to Earth-F40 - Quantum Innovation Sphere",
    position: [-300, 50, 280] as [number, number, number],
    sunColor: "#00D9FF",
    planets: [
      { name: "Nova", size: 0.9, color: "#F39C12", orbitRadius: 6, speed: 3.8, info: "Innovation", link: "#" },
      { name: "Stellar", size: 1.1, color: "#2ECC71", orbitRadius: 10, speed: 2.5, info: "Scale", link: "#" },
      { name: "Cosmic", size: 0.5, color: "#E67E22", orbitRadius: 14, speed: 2.0, info: "Impact", link: "#" },
      { name: "Quantum", size: 0.4, color: "#3498DB", orbitRadius: 18, speed: 1.7, info: "Future", link: "#" },
      { name: "Stellar Ring", size: 1.2, color: "#8E44AD", orbitRadius: 23, speed: 1.4, info: "Vision", link: "#" },
      { name: "Infinity", size: 0.6, color: "#C0392B", orbitRadius: 28, speed: 1.2, info: "Legacy", link: "#" },
    ],
    nebulaClouds: 6,
    starClusters: 3,
    comets: 4,
    hasGasGiant: true,
  },
]

function Planet({
  size,
  color,
  orbitRadius,
  speed,
  name,
  info,
  onClick,
  systemPosition,
}: {
  size: number
  color: string
  orbitRadius: number
  speed: number
  name: string
  info: string
  onClick: () => void
  systemPosition: [number, number, number]
}) {
  const planetRef = useRef<THREE.Mesh>(null)
  const orbitRef = useRef<THREE.Line>(null)
  const [hovered, setHovered] = useState(false)

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime()
    if (planetRef.current) {
      const angle = (time * speed) / 10
      planetRef.current.position.x = systemPosition[0] + Math.cos(angle) * orbitRadius
      planetRef.current.position.y = systemPosition[1]
      planetRef.current.position.z = systemPosition[2] + Math.sin(angle) * orbitRadius
      planetRef.current.rotation.y = time * 0.5
    }
  })

  const orbitPoints = []
  for (let i = 0; i <= 64; i++) {
    const angle = (i / 64) * Math.PI * 2
    orbitPoints.push(
      new THREE.Vector3(
        systemPosition[0] + Math.cos(angle) * orbitRadius,
        systemPosition[1],
        systemPosition[2] + Math.sin(angle) * orbitRadius,
      ),
    )
  }
  const orbitGeometry = new THREE.BufferGeometry().setFromPoints(orbitPoints)

  return (
    <>
      <line ref={orbitRef} geometry={orbitGeometry}>
        <lineBasicMaterial color="#ffffff" opacity={0.2} transparent />
      </line>

      <mesh
        ref={planetRef}
        onClick={onClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        scale={hovered ? size * 1.3 : size}
      >
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={hovered ? 0.8 : 0.3}
          roughness={0.7}
          metalness={0.2}
        />
      </mesh>

      {hovered && (
        <mesh position={planetRef.current?.position || [0, 0, 0]} scale={size * 2}>
          <sphereGeometry args={[1, 16, 16]} />
          <meshBasicMaterial color={color} transparent opacity={0.2} />
        </mesh>
      )}
    </>
  )
}

function Sun({
  onClick,
  position,
  color,
  secondaryColor,
}: {
  onClick: () => void
  position: [number, number, number]
  color: string
  secondaryColor?: string
}) {
  const sunRef = useRef<THREE.Mesh>(null)
  const secondarySunRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useFrame(({ clock }) => {
    if (sunRef.current) {
      sunRef.current.rotation.y = clock.getElapsedTime() * 0.2
    }
    if (secondarySunRef.current && secondaryColor) {
      const time = clock.getElapsedTime()
      secondarySunRef.current.position.x = position[0] + Math.cos(time * 0.5) * 4
      secondarySunRef.current.position.z = position[2] + Math.sin(time * 0.5) * 4
      secondarySunRef.current.rotation.y = time * 0.3
    }
  })

  return (
    <>
      <mesh
        ref={sunRef}
        position={position}
        onClick={onClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        scale={hovered ? 2.2 : 2}
      >
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={hovered ? 2 : 1.5}
          roughness={0.3}
          metalness={0.1}
        />

        <mesh scale={1.5}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshBasicMaterial color={color} transparent opacity={0.1} />
        </mesh>

        <pointLight position={[0, 0, 0]} intensity={2} color={color} distance={50} />
      </mesh>

      {secondaryColor && (
        <mesh
          ref={secondarySunRef}
          onClick={onClick}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
          scale={hovered ? 1.5 : 1.3}
        >
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial
            color={secondaryColor}
            emissive={secondaryColor}
            emissiveIntensity={hovered ? 1.8 : 1.3}
            roughness={0.3}
            metalness={0.1}
          />
          <mesh scale={1.3}>
            <sphereGeometry args={[1, 32, 32]} />
            <meshBasicMaterial color={secondaryColor} transparent opacity={0.1} />
          </mesh>
          <pointLight position={[0, 0, 0]} intensity={1.5} color={secondaryColor} distance={40} />
        </mesh>
      )}
    </>
  )
}

function AsteroidBelt({ systemPosition }: { systemPosition: [number, number, number] }) {
  const asteroidCount = 200
  const asteroidsRef = useRef<THREE.InstancedMesh>(null)
  const [collisions, setCollisions] = useState<Array<{ position: [number, number, number]; time: number }>>([])
  const asteroidData = useRef<Array<{ angle: number; radius: number; speed: number; size: number; yOffset: number }>>(
    [],
  )
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const dummyRef = useRef(new THREE.Object3D())
  const lastCollisionTimeRef = useRef(0)

  useEffect(() => {
    audioRef.current = new Audio()
    audioRef.current.src =
      "data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIFmS67OihUBELTqXh8LJnHgU2jdXwyXksBSh+zPLaizsKGGS56+mjUhILTKPh8LJnHwU2jtXwyXksBSh+zPLaizsKGGS56+mjUhILTKPh8LJnHwU2jtXwyXksBSh+zPLaizsKGGS56+mjUhILTKPh8LJnHwU2jtXwyXks"

    asteroidData.current = []

    if (!asteroidsRef.current) return
    const dummy = dummyRef.current

    for (let i = 0; i < asteroidCount; i++) {
      const angle = Math.random() * Math.PI * 2
      const radius = 18 + Math.random() * 2
      const size = 0.05 + Math.random() * 0.1
      const speed = 0.02 + Math.random() * 0.03
      const yOffset = (Math.random() - 0.5) * 0.5

      asteroidData.current.push({ angle, radius, size, speed, yOffset })

      dummy.position.set(
        systemPosition[0] + Math.cos(angle) * radius,
        systemPosition[1] + yOffset,
        systemPosition[2] + Math.sin(angle) * radius,
      )
      dummy.scale.setScalar(size)
      dummy.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI)
      dummy.updateMatrix()

      asteroidsRef.current.setMatrixAt(i, dummy.matrix)
    }
    asteroidsRef.current.instanceMatrix.needsUpdate = true
  }, [systemPosition])

  useFrame(({ clock }) => {
    if (!asteroidsRef.current || asteroidData.current.length === 0) return

    const dummy = dummyRef.current
    const time = clock.getElapsedTime()
    const currentTime = Date.now()

    for (let i = 0; i < asteroidCount; i++) {
      const data = asteroidData.current[i]
      if (!data) continue

      data.angle += data.speed * 0.016

      dummy.position.set(
        systemPosition[0] + Math.cos(data.angle) * data.radius,
        systemPosition[1] + data.yOffset + Math.sin(time * 0.5 + i) * 0.1,
        systemPosition[2] + Math.sin(data.angle) * data.radius,
      )
      dummy.scale.setScalar(data.size)
      dummy.rotation.set(time + i, time * 0.5 + i, time * 0.3 + i)
      dummy.updateMatrix()

      asteroidsRef.current.setMatrixAt(i, dummy.matrix)

      if (Math.random() < 0.0001 && currentTime - lastCollisionTimeRef.current > 8000) {
        const collisionPos: [number, number, number] = [dummy.position.x, dummy.position.y, dummy.position.z]
        setCollisions((prev) => [...prev.slice(-5), { position: collisionPos, time: currentTime }])
        lastCollisionTimeRef.current = currentTime

        if (audioRef.current) {
          const audio = audioRef.current.cloneNode() as HTMLAudioElement
          audio.volume = 0.2
          audio.play().catch(() => {})
        }
      }
    }

    asteroidsRef.current.instanceMatrix.needsUpdate = true
  })

  useEffect(() => {
    const interval = setInterval(() => {
      setCollisions((prev) => prev.filter((c) => Date.now() - c.time < 2000))
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <>
      <instancedMesh ref={asteroidsRef} args={[undefined, undefined, asteroidCount]}>
        <dodecahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#9e9e9e" roughness={0.9} metalness={0.1} />
      </instancedMesh>

      {collisions.map((collision, i) => (
        <CollisionRipple key={`${collision.time}-${i}`} position={collision.position} time={collision.time} />
      ))}
    </>
  )
}

function CollisionRipple({ position, time }: { position: [number, number, number]; time: number }) {
  const rippleRef = useRef<THREE.Mesh>(null)

  useFrame(() => {
    if (!rippleRef.current) return

    const elapsed = (Date.now() - time) / 1000
    const scale = 0.5 + elapsed * 3
    const opacity = Math.max(0, 1 - elapsed / 2)

    rippleRef.current.scale.setScalar(scale)
    ;(rippleRef.current.material as THREE.MeshBasicMaterial).opacity = opacity
  })

  return (
    <mesh ref={rippleRef} position={position}>
      <sphereGeometry args={[1, 16, 16]} />
      <meshBasicMaterial color="#ff6600" transparent opacity={1} wireframe />
    </mesh>
  )
}

function MilkyWayParticles() {
  const particlesRef = useRef<THREE.Points>(null)

  useEffect(() => {
    if (!particlesRef.current) return

    const count = 5000
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)

    for (let i = 0; i < count * 3; i += 3) {
      const radius = Math.random() * 150 + 20
      const angle = Math.random() * Math.PI * 2
      const height = (Math.random() - 0.5) * 80

      positions[i] = Math.cos(angle) * radius
      positions[i + 1] = height
      positions[i + 2] = Math.sin(angle) * radius

      colors[i] = Math.random() * 0.5 + 0.5
      colors[i + 1] = Math.random() * 0.5 + 0.5
      colors[i + 2] = Math.random() * 0.5 + 0.5
    }

    particlesRef.current.geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3))
    particlesRef.current.geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3))
  }, [])

  useFrame(({ clock }) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = clock.getElapsedTime() * 0.01
    }
  })

  return (
    <points ref={particlesRef}>
      <bufferGeometry />
      <pointsMaterial size={0.1} vertexColors transparent opacity={0.6} />
    </points>
  )
}

function InterSystemConnections() {
  return (
    <>
      {solarSystems.map((system, i) => {
        if (i === solarSystems.length - 1) return null
        const nextSystem = solarSystems[i + 1]
        const points = [new THREE.Vector3(...system.position), new THREE.Vector3(...nextSystem.position)]
        const geometry = new THREE.BufferGeometry().setFromPoints(points)

        return (
          <line key={i} geometry={geometry}>
            <lineBasicMaterial color="#ffffff" opacity={0.05} transparent />
          </line>
        )
      })}
    </>
  )
}

function SystemLabel({ position, name }: { position: [number, number, number]; name: string }) {
  const [hovered, setHovered] = useState(false)

  return (
    <mesh
      position={[position[0], position[1] + 5, position[2]]}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <planeGeometry args={[10, 2]} />
      <meshBasicMaterial color="#000000" transparent opacity={hovered ? 0.9 : 0.5} side={THREE.DoubleSide} />
    </mesh>
  )
}

function NebulaClouds({
  systemPosition,
  count,
  color,
}: { systemPosition: [number, number, number]; count: number; color: string }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => {
        const angle = (i / count) * Math.PI * 2
        const radius = 25 + Math.random() * 15
        return (
          <mesh
            key={i}
            position={[
              systemPosition[0] + Math.cos(angle) * radius,
              systemPosition[1] + (Math.random() - 0.5) * 10,
              systemPosition[2] + Math.sin(angle) * radius,
            ]}
          >
            <sphereGeometry args={[3 + Math.random() * 2, 16, 16]} />
            <meshBasicMaterial color={color} transparent opacity={0.1} />
          </mesh>
        )
      })}
    </>
  )
}

function StarClusters({ systemPosition, count }: { systemPosition: [number, number, number]; count: number }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => {
        const angle = (i / count) * Math.PI * 2 + Math.PI / count
        const radius = 30 + Math.random() * 10
        const clusterStars = 50
        return (
          <group key={i}>
            {Array.from({ length: clusterStars }).map((_, j) => (
              <mesh
                key={j}
                position={[
                  systemPosition[0] + Math.cos(angle) * radius + (Math.random() - 0.5) * 5,
                  systemPosition[1] + (Math.random() - 0.5) * 5,
                  systemPosition[2] + Math.sin(angle) * radius + (Math.random() - 0.5) * 5,
                ]}
              >
                <sphereGeometry args={[0.05, 8, 8]} />
                <meshBasicMaterial color="#ffffff" />
              </mesh>
            ))}
          </group>
        )
      })}
    </>
  )
}

function Comets({
  systemPosition,
  count,
  systemColor,
}: { systemPosition: [number, number, number]; count: number; systemColor: string }) {
  const cometsRef = useRef<Array<{ angle: number; radius: number; speed: number }>>([])

  useEffect(() => {
    cometsRef.current = Array.from({ length: count }).map(() => ({
      angle: Math.random() * Math.PI * 2,
      radius: 30 + Math.random() * 20,
      speed: 0.5 + Math.random() * 0.5,
    }))
  }, [count])

  return (
    <>
      {cometsRef.current.map((comet, i) => (
        <Comet key={i} systemPosition={systemPosition} {...comet} color={systemColor} />
      ))}
    </>
  )
}

function Comet({
  systemPosition,
  angle,
  radius,
  speed,
  color,
}: {
  systemPosition: [number, number, number]
  angle: number
  radius: number
  speed: number
  color: string
}) {
  const cometRef = useRef<THREE.Mesh>(null)
  const tailRef = useRef<THREE.Mesh>(null)
  const angleRef = useRef(angle)

  useFrame(() => {
    if (!cometRef.current || !tailRef.current) return
    angleRef.current += speed * 0.01

    const x = systemPosition[0] + Math.cos(angleRef.current) * radius
    const y = systemPosition[1] + Math.sin(angleRef.current * 0.5) * 3
    const z = systemPosition[2] + Math.sin(angleRef.current) * radius

    cometRef.current.position.set(x, y, z)

    tailRef.current.position.set(x - Math.cos(angleRef.current) * 1.5, y, z - Math.sin(angleRef.current) * 1.5)
    tailRef.current.rotation.set(0, 0, -angleRef.current)
  })

  return (
    <>
      <mesh ref={cometRef}>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <mesh ref={tailRef}>
        <coneGeometry args={[0.3, 3, 8]} />
        <meshBasicMaterial color={color} transparent opacity={0.3} />
      </mesh>
    </>
  )
}

function GasGiant({ systemPosition }: { systemPosition: [number, number, number] }) {
  const planetRef = useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    if (!planetRef.current) return
    const time = clock.getElapsedTime()
    const angle = time * 0.1
    planetRef.current.position.set(
      systemPosition[0] + Math.cos(angle) * 35,
      systemPosition[1],
      systemPosition[2] + Math.sin(angle) * 35,
    )
    planetRef.current.rotation.y = time * 0.5
  })

  return (
    <>
      <mesh ref={planetRef}>
        <sphereGeometry args={[2.5, 32, 32]} />
        <meshStandardMaterial color="#D4A373" emissive="#D4A373" emissiveIntensity={0.2} />
      </mesh>
      {planetRef.current && (
        <>
          <mesh position={planetRef.current.position} rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[3, 5, 64]} />
            <meshBasicMaterial color="#8B7355" transparent opacity={0.6} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={planetRef.current.position} rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[5.2, 6, 64]} />
            <meshBasicMaterial color="#654321" transparent opacity={0.4} side={THREE.DoubleSide} />
          </mesh>
        </>
      )}
    </>
  )
}

function GalaxyWelcome({ nearestGalaxy }: { nearestGalaxy: string | null }) {
  if (!nearestGalaxy) return null

  return (
    <div className="pointer-events-none fixed top-8 left-1/2 z-50 -translate-x-1/2 animate-fade-in">
      <div className="rounded-lg bg-black/80 px-6 py-3 backdrop-blur-sm">
        <p className="font-mono text-lg text-cyan-400">{nearestGalaxy}</p>
      </div>
    </div>
  )
}

function GalaxyDetector({
  systems,
  onGalaxyChange,
}: { systems: typeof solarSystems; onGalaxyChange: (name: string | null) => void }) {
  const { camera } = useThree()

  useFrame(() => {
    let closest = null
    let minDistance = Number.POSITIVE_INFINITY

    systems.forEach((system) => {
      const distance = camera.position.distanceTo(new THREE.Vector3(...system.position))
      if (distance < 50 && distance < minDistance) {
        minDistance = distance
        closest = system.displayName
      }
    })

    onGalaxyChange(closest)
  })

  return null
}

function CameraNavigator({ targetIndex, onComplete }: { targetIndex: number; onComplete: () => void }) {
  const { camera } = useThree()
  const targetPositionRef = useRef(new THREE.Vector3())
  const isMovingRef = useRef(false)
  const completedRef = useRef(false)

  useEffect(() => {
    const targetSystem = solarSystems[targetIndex]
    const offset = new THREE.Vector3(0, 50, 0)
    targetPositionRef.current.set(
      targetSystem.position[0] + offset.x,
      targetSystem.position[1] + offset.y,
      targetSystem.position[2] + offset.z,
    )
    isMovingRef.current = true
    completedRef.current = false
  }, [targetIndex])

  useFrame(() => {
    if (!isMovingRef.current) return

    const distance = camera.position.distanceTo(targetPositionRef.current)

    if (distance < 0.5) {
      camera.position.copy(targetPositionRef.current)
      isMovingRef.current = false
      if (!completedRef.current) {
        completedRef.current = true
        onComplete()
      }
      return
    }

    camera.position.lerp(targetPositionRef.current, 0.03)

    const lookAtTarget = new THREE.Vector3(...solarSystems[targetIndex].position)
    const currentLookAt = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion)
    const targetLookAt = lookAtTarget.clone().sub(camera.position).normalize()
    currentLookAt.lerp(targetLookAt, 0.03)
    camera.lookAt(camera.position.clone().add(currentLookAt))
  })

  return null
}

function MultiGalaxy({
  onPlanetClick,
  onGalaxyChange,
  navigationIndex,
  onNavigationComplete,
}: {
  onPlanetClick: (link: string, name: string) => void
  onGalaxyChange: (name: string | null) => void
  navigationIndex: number | null
  onNavigationComplete: () => void
}) {
  return (
    <>
      <ambientLight intensity={0.2} />

      <GalaxyDetector systems={solarSystems} onGalaxyChange={onGalaxyChange} />

      {navigationIndex !== null && <CameraNavigator targetIndex={navigationIndex} onComplete={onNavigationComplete} />}

      {solarSystems.map((system, systemIndex) => (
        <group key={systemIndex}>
          <Sun
            onClick={() => onPlanetClick("/", system.name)}
            position={system.position}
            color={system.sunColor}
            secondaryColor={system.secondarySunColor}
          />

          {system.planets.map((planet, planetIndex) => (
            <Planet
              key={planetIndex}
              {...planet}
              systemPosition={system.position}
              onClick={() => onPlanetClick(planet.link, planet.name)}
            />
          ))}

          <AsteroidBelt systemPosition={system.position} />
          <NebulaClouds systemPosition={system.position} count={system.nebulaClouds} color={system.sunColor} />
          <StarClusters systemPosition={system.position} count={system.starClusters} />
          <Comets systemPosition={system.position} count={system.comets} systemColor={system.sunColor} />
          {system.hasGasGiant && <GasGiant systemPosition={system.position} />}
        </group>
      ))}

      <MilkyWayParticles />

      <Stars radius={300} depth={200} count={15000} factor={8} saturation={0} fade speed={1} />

      <OrbitControls
        enableZoom={true}
        enablePan={true}
        enableRotate={true}
        minDistance={3}
        maxDistance={600}
        zoomSpeed={1}
        rotateSpeed={0.7}
        panSpeed={0.8}
        makeDefault
      />
    </>
  )
}

function AsteroidsGame({ onClose }: { onClose: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [score, setScore] = useState(0)
  const [gameOver, setGameOver] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const gameStateRef = useRef({
    ship: {
      x: 0,
      y: 0,
      angle: 0,
      velocityX: 0,
      velocityY: 0,
      rotation: 0,
      thrust: false,
    },
    bullets: [] as Array<{ x: number; y: number; velocityX: number; velocityY: number; life: number }>,
    asteroids: [] as Array<{
      x: number
      y: number
      velocityX: number
      velocityY: number
      size: number
      rotation: number
    }>,
    keys: {} as Record<string, boolean>,
    score: 0,
    gameRunning: true,
  })

  useEffect(() => {
    setIsMobile(/iPhone|iPad|iPod|Android/i.test(navigator.userAgent))
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const width = canvas.width
    const height = canvas.height
    const state = gameStateRef.current

    // Initialize ship
    state.ship.x = width / 2
    state.ship.y = height / 2

    // Initialize asteroids
    for (let i = 0; i < 5; i++) {
      const angle = Math.random() * Math.PI * 2
      const speed = 1 + Math.random()
      state.asteroids.push({
        x: Math.random() * width,
        y: Math.random() * height,
        velocityX: Math.cos(angle) * speed,
        velocityY: Math.sin(angle) * speed,
        size: 40,
        rotation: Math.random() * Math.PI * 2,
      })
    }

    // Keyboard controls
    const handleKeyDown = (e: KeyboardEvent) => {
      state.keys[e.key] = true
      if (e.key === " ") {
        e.preventDefault()
        shoot()
      }
    }

    const handleKeyUp = (e: KeyboardEvent) => {
      state.keys[e.key] = false
    }

    const shoot = () => {
      if (!state.gameRunning) return
      const angle = state.ship.angle
      state.bullets.push({
        x: state.ship.x,
        y: state.ship.y,
        velocityX: Math.cos(angle) * 8 + state.ship.velocityX,
        velocityY: Math.sin(angle) * 8 + state.ship.velocityY,
        life: 60,
      })
    }

    window.addEventListener("keydown", handleKeyDown)
    window.addEventListener("keyup", handleKeyUp)

    // Game loop
    const gameLoop = () => {
      if (!state.gameRunning) return

      ctx.fillStyle = "#000"
      ctx.fillRect(0, 0, width, height)

      // Draw stars
      ctx.fillStyle = "#fff"
      for (let i = 0; i < 100; i++) {
        const x = (i * 157) % width
        const y = (i * 211) % height
        ctx.fillRect(x, y, 1, 1)
      }

      // Ship controls
      if (state.keys["ArrowLeft"]) {
        state.ship.angle -= 0.1
      }
      if (state.keys["ArrowRight"]) {
        state.ship.angle += 0.1
      }
      if (state.keys["ArrowUp"]) {
        state.ship.velocityX += Math.cos(state.ship.angle) * 0.1
        state.ship.velocityY += Math.sin(state.ship.angle) * 0.1
        state.ship.thrust = true
      } else {
        state.ship.thrust = false
      }

      // Apply friction
      state.ship.velocityX *= 0.99
      state.ship.velocityY *= 0.99

      // Update ship position
      state.ship.x += state.ship.velocityX
      state.ship.y += state.ship.velocityY

      // Wrap ship
      if (state.ship.x < 0) state.ship.x = width
      if (state.ship.x > width) state.ship.x = 0
      if (state.ship.y < 0) state.ship.y = height
      if (state.ship.y > height) state.ship.y = 0

      // Draw ship
      ctx.save()
      ctx.translate(state.ship.x, state.ship.y)
      ctx.rotate(state.ship.angle)
      ctx.strokeStyle = "#0ff"
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(15, 0)
      ctx.lineTo(-10, -8)
      ctx.lineTo(-10, 8)
      ctx.closePath()
      ctx.stroke()

      // Draw thrust
      if (state.ship.thrust) {
        ctx.fillStyle = "#f80"
        ctx.beginPath()
        ctx.moveTo(-10, -3)
        ctx.lineTo(-18, 0)
        ctx.lineTo(-10, 3)
        ctx.closePath()
        ctx.fill()
      }
      ctx.restore()

      // Update and draw bullets
      state.bullets = state.bullets.filter((bullet) => {
        bullet.x += bullet.velocityX
        bullet.y += bullet.velocityY
        bullet.life--

        if (bullet.x < 0) bullet.x = width
        if (bullet.x > width) bullet.x = 0
        if (bullet.y < 0) bullet.y = height
        if (bullet.y > height) bullet.y = 0

        ctx.fillStyle = "#fff"
        ctx.fillRect(bullet.x - 2, bullet.y - 2, 4, 4)

        return bullet.life > 0
      })

      // Update and draw asteroids
      state.asteroids.forEach((asteroid, index) => {
        asteroid.x += asteroid.velocityX
        asteroid.y += asteroid.velocityY
        asteroid.rotation += 0.02

        if (asteroid.x < 0) asteroid.x = width
        if (asteroid.x > width) asteroid.x = 0
        if (asteroid.y < 0) asteroid.y = height
        if (asteroid.y > height) asteroid.y = 0

        // Check collision with ship
        const dx = state.ship.x - asteroid.x
        const dy = state.ship.y - asteroid.y
        const distance = Math.sqrt(dx * dx + dy * dy)
        if (distance < asteroid.size + 10) {
          state.gameRunning = false
          setGameOver(true)
          return
        }

        // Check collision with bullets
        state.bullets.forEach((bullet, bulletIndex) => {
          const bdx = bullet.x - asteroid.x
          const bdy = bullet.y - asteroid.y
          const bdist = Math.sqrt(bdx * bdx + bdy * bdy)
          if (bdist < asteroid.size) {
            state.bullets.splice(bulletIndex, 1)
            state.asteroids.splice(index, 1)
            state.score += 10
            setScore(state.score)

            // Split asteroid
            if (asteroid.size > 15) {
              for (let i = 0; i < 2; i++) {
                const angle = Math.random() * Math.PI * 2
                const speed = 1 + Math.random()
                state.asteroids.push({
                  x: asteroid.x,
                  y: asteroid.y,
                  velocityX: Math.cos(angle) * speed,
                  velocityY: Math.sin(angle) * speed,
                  size: asteroid.size / 2,
                  rotation: Math.random() * Math.PI * 2,
                })
              }
            }

            // Add new asteroid if running low
            if (state.asteroids.length < 3) {
              const angle = Math.random() * Math.PI * 2
              const speed = 1 + Math.random() * 1.5
              const edge = Math.floor(Math.random() * 4)
              let x = 0,
                y = 0
              if (edge === 0) {
                x = 0
                y = Math.random() * height
              } else if (edge === 1) {
                x = width
                y = Math.random() * height
              } else if (edge === 2) {
                x = Math.random() * width
                y = 0
              } else {
                x = Math.random() * width
                y = height
              }

              state.asteroids.push({
                x,
                y,
                velocityX: Math.cos(angle) * speed,
                velocityY: Math.sin(angle) * speed,
                size: 40,
                rotation: Math.random() * Math.PI * 2,
              })
            }
          }
        })

        // Draw asteroid
        ctx.save()
        ctx.translate(asteroid.x, asteroid.y)
        ctx.rotate(asteroid.rotation)
        ctx.strokeStyle = "#888"
        ctx.lineWidth = 2
        ctx.beginPath()
        for (let i = 0; i < 8; i++) {
          const angle = (i / 8) * Math.PI * 2
          const radius = asteroid.size * (0.8 + Math.random() * 0.4)
          const x = Math.cos(angle) * radius
          const y = Math.sin(angle) * radius
          if (i === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.closePath()
        ctx.stroke()
        ctx.restore()
      })

      if (state.gameRunning) {
        requestAnimationFrame(gameLoop)
      }
    }

    gameLoop()

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      window.removeEventListener("keyup", handleKeyUp)
      state.gameRunning = false
    }
  }, [])

  const handleMobileControl = (direction: "left" | "right" | "thrust" | "shoot") => {
    const state = gameStateRef.current
    if (direction === "left") {
      state.ship.angle -= 0.2
    } else if (direction === "right") {
      state.ship.angle += 0.2
    } else if (direction === "thrust") {
      state.ship.velocityX += Math.cos(state.ship.angle) * 0.2
      state.ship.velocityY += Math.sin(state.ship.angle) * 0.2
    } else if (direction === "shoot") {
      const angle = state.ship.angle
      state.bullets.push({
        x: state.ship.x,
        y: state.ship.y,
        velocityX: Math.cos(angle) * 8 + state.ship.velocityX,
        velocityY: Math.sin(angle) * 8 + state.ship.velocityY,
        life: 60,
      })
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-sm">
      <div className="relative flex flex-col items-center gap-4">
        <div className="flex items-center justify-between w-full px-4">
          <div className="font-mono text-2xl text-cyan-400">SCORE: {score}</div>
          <button onClick={onClose} className="rounded-lg bg-red-600 px-4 py-2 font-mono text-white hover:bg-red-700">
            EXIT
          </button>
        </div>

        <canvas ref={canvasRef} width={800} height={600} className="border-4 border-cyan-500 rounded-lg" />

        {gameOver && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/80">
            <div className="text-center">
              <h2 className="mb-4 font-mono text-4xl text-red-500">GAME OVER</h2>
              <p className="mb-6 font-mono text-2xl text-white">Final Score: {score}</p>
              <button
                onClick={() => window.location.reload()}
                className="rounded-lg bg-cyan-600 px-6 py-3 font-mono text-white hover:bg-cyan-700"
              >
                PLAY AGAIN
              </button>
            </div>
          </div>
        )}

        {isMobile && (
          <div className="flex gap-4 mt-4">
            <button
              onTouchStart={() => handleMobileControl("left")}
              className="rounded-lg bg-cyan-600 px-8 py-6 font-mono text-2xl text-white active:bg-cyan-700"
            >
              ← LEFT
            </button>
            <button
              onTouchStart={() => handleMobileControl("thrust")}
              className="rounded-lg bg-green-600 px-8 py-6 font-mono text-2xl text-white active:bg-green-700"
            >
              ↑ THRUST
            </button>
            <button
              onTouchStart={() => handleMobileControl("right")}
              className="rounded-lg bg-cyan-600 px-8 py-6 font-mono text-2xl text-white active:bg-cyan-700"
            >
              RIGHT →
            </button>
            <button
              onTouchStart={() => handleMobileControl("shoot")}
              className="rounded-lg bg-red-600 px-8 py-6 font-mono text-2xl text-white active:bg-red-700"
            >
              🔫 SHOOT
            </button>
          </div>
        )}

        <div className="font-mono text-sm text-slate-400 text-center">
          {isMobile ? "Use buttons to control" : "Arrow Keys to move • Space to shoot"}
        </div>
      </div>
    </div>
  )
}

export function HeroLanding() {
  const [selectedPlanet, setSelectedPlanet] = useState<{ name: string; link: string } | null>(null)
  const [showInstructions, setShowInstructions] = useState(true)
  const [isIdle, setIsIdle] = useState(false)
  const [nearestGalaxy, setNearestGalaxy] = useState<string | null>(null)
  const [navigationIndex, setNavigationIndex] = useState<number | null>(null)
  const [isNavigating, setIsNavigating] = useState(false)
  const [showArcade, setShowArcade] = useState(false)
  const [isHoveringOverlay, setIsHoveringOverlay] = useState(false)
  const idleTimerRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    const resetIdleTimer = () => {
      if (!isHoveringOverlay) {
        setIsIdle(false)
      }
      if (idleTimerRef.current) {
        clearTimeout(idleTimerRef.current)
      }
      idleTimerRef.current = setTimeout(() => {
        if (!isHoveringOverlay) {
          setIsIdle(true)
        }
      }, 3000)
    }

    resetIdleTimer()

    const handleActivity = () => {
      resetIdleTimer()
    }

    window.addEventListener("mousemove", handleActivity)
    window.addEventListener("touchstart", handleActivity)
    window.addEventListener("wheel", handleActivity)
    window.addEventListener("keydown", handleActivity)

    return () => {
      window.removeEventListener("mousemove", handleActivity)
      window.removeEventListener("touchstart", handleActivity)
      window.removeEventListener("wheel", handleActivity)
      window.removeEventListener("keydown", handleActivity)
      if (idleTimerRef.current) {
        clearTimeout(idleTimerRef.current)
      }
    }
  }, [isHoveringOverlay])

  const handlePlanetClick = (link: string, name: string) => {
    setSelectedPlanet({ name, link })
    setTimeout(() => {
      if (link !== "#") {
        window.location.href = link
      }
    }, 1000)
  }

  const handleNavigateToGalaxy = (index: number) => {
    setIsNavigating(true)
    setNavigationIndex(index)
  }

  const handleNavigationComplete = () => {
    setIsNavigating(false)
    setNavigationIndex(null)
  }

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black">
      {!showArcade && (
        <button onClick={() => setShowArcade(true)} className="pointer-events-auto fixed top-8 right-8 z-50 group">
          <div className="relative">
            <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 blur-lg opacity-75 group-hover:opacity-100 transition-opacity" />
            <div className="relative rounded-lg bg-black/80 backdrop-blur-sm px-6 py-3 border-2 border-cyan-500 group-hover:border-purple-500 transition-all">
              <span className="font-mono text-lg text-white font-bold">🕹️ ARCADE</span>
            </div>
          </div>
        </button>
      )}

      {showArcade && <AsteroidsGame onClose={() => setShowArcade(false)} />}

      <Canvas camera={{ position: [0, 15, 25], fov: 60 }} gl={{ antialias: true, alpha: true }}>
        <Suspense fallback={null}>
          <MultiGalaxy
            onPlanetClick={handlePlanetClick}
            onGalaxyChange={setNearestGalaxy}
            navigationIndex={navigationIndex}
            onNavigationComplete={handleNavigationComplete}
          />
        </Suspense>
      </Canvas>

      {nearestGalaxy && <GalaxyWelcome nearestGalaxy={nearestGalaxy} />}

      <div className="pointer-events-auto fixed bottom-8 left-1/2 z-50 flex -translate-x-1/2 gap-3">
        {solarSystems.map((system, index) => (
          <button
            key={index}
            onClick={() => handleNavigateToGalaxy(index)}
            disabled={isNavigating}
            className="group relative flex flex-col items-center gap-1 rounded-lg bg-black/60 px-4 py-2 backdrop-blur-sm transition-all hover:bg-black/80 disabled:opacity-50"
            title={system.name}
          >
            <div
              className={`h-2 w-2 rounded-full transition-all ${
                nearestGalaxy === system.displayName
                  ? "bg-cyan-400 shadow-lg shadow-cyan-400/50"
                  : "bg-slate-500 group-hover:bg-slate-300"
              }`}
            />
            <span className="font-mono text-xs text-slate-300 group-hover:text-white">{system.name}</span>
          </button>
        ))}
      </div>

      {(isIdle || isHoveringOverlay) && !selectedPlanet && (
        <div
          className="pointer-events-auto absolute inset-0 flex items-center justify-center"
          onMouseEnter={() => setIsHoveringOverlay(true)}
          onMouseLeave={() => setIsHoveringOverlay(false)}
          onTouchStart={() => setIsHoveringOverlay(true)}
        >
          <div className="animate-gentle-fade-in max-w-2xl px-8 text-center">
            <h1 className="mb-4 text-5xl font-bold tracking-tight text-white md:text-7xl transition-all duration-300 hover:scale-105 hover:text-cyan-400">
              Adeiza Onimisi Adeolu
            </h1>
            <p className="mb-8 text-lg leading-relaxed text-slate-300 md:text-xl transition-all duration-300 hover:text-white">
              Backend architect & systems engineer with 5+ years building scalable APIs, microservices, and full-stack
              solutions. Passionate about crafting elegant code that powers real-world impact.
            </p>
            <Link href="/about" className="pointer-events-auto inline-block touch-manipulation">
              <Button
                size="lg"
                className="bg-cyan-500 text-lg font-semibold text-white transition-all duration-300 hover:scale-110 hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-400/50 active:scale-105"
              >
                About Me
              </Button>
            </Link>
          </div>
        </div>
      )}

      {selectedPlanet && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="animate-fade-in rounded-lg bg-black/90 px-8 py-6 text-center backdrop-blur-sm">
            <p className="font-mono text-2xl text-white">Traveling to {selectedPlanet.name}...</p>
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes fade-out {
          0% {
            opacity: 1;
          }
          80% {
            opacity: 1;
          }
          100% {
            opacity: 0;
          }
        }
        
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes gentle-fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-out {
          animation: fade-out 5s ease-out forwards;
        }

        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }

        .animate-gentle-fade-in {
          animation: gentle-fade-in 1s ease-out;
        }
      `}</style>
    </div>
  )
}
