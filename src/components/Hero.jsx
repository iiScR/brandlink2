import { useEffect, useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'

/* ───────── 3D SCENE COMPONENTS ───────── */

function MainShape({ scrollProgress }) {
  const meshRef = useRef()
  const matRef = useRef()

  useFrame((state) => {
    const t = state.clock.elapsedTime
    const sp = scrollProgress.current
    if (meshRef.current) {
      meshRef.current.scale.setScalar((1 + Math.sin(t * 1.05) * 0.03) * (1 - sp * 0.7))
      meshRef.current.rotation.y = t * 0.025 + sp * Math.PI
      meshRef.current.rotation.x = Math.sin(t * 0.015) * 0.1 + sp * 0.3
    }
    if (matRef.current) {
      const pulse = 0.2 + Math.sin(t * 1.57) * 0.1
      matRef.current.emissive.setRGB(sp * pulse, (0.4 + sp * 0.6) * pulse, (1 - sp * 0.3) * pulse)
      matRef.current.opacity = 0.25 - sp * 0.2
      matRef.current.transmission = 0.9 - sp * 0.5
    }
  })

  return (
    <mesh ref={meshRef}>
      <torusKnotGeometry args={[1.2, 0.38, 180, 24]} />
      <meshPhysicalMaterial
        ref={matRef}
        color="#ffffff"
        transparent
        opacity={0.25}
        roughness={0.08}
        metalness={0.95}
        transmission={0.9}
        thickness={2}
        ior={1.5}
        emissive="#0071E3"
        emissiveIntensity={0.2}
        clearcoat={1}
        clearcoatRoughness={0.05}
      />
    </mesh>
  )
}

function OrbitingParticles({ scrollProgress }) {
  const pointsRef = useRef()
  const count = 250
  const { positions, speeds } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const spd = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = 2 + Math.random() * 2.5
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pos[i * 3 + 2] = r * Math.cos(phi)
      spd[i] = 0.2 + Math.random() * 0.8
    }
    return { positions: pos, speeds: spd }
  }, [])

  useFrame((state) => {
    if (!pointsRef.current) return
    const t = state.clock.elapsedTime
    const sp = scrollProgress.current
    const speedMult = 1 + sp * 2
    const arr = pointsRef.current.geometry.attributes.position.array
    for (let i = 0; i < count; i++) {
      const s = speeds[i] * speedMult
      const x = positions[i * 3], y = positions[i * 3 + 1], z = positions[i * 3 + 2]
      const r = Math.sqrt(x * x + y * y + z * z)
      const theta = Math.atan2(y, x) + t * s * 0.02
      const phi = Math.acos(z / r) + Math.sin(t * s * 0.01) * 0.05
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      arr[i * 3 + 2] = r * Math.cos(phi)
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#0071E3" transparent opacity={0.5} sizeAttenuation />
    </points>
  )
}

function AmbientParticles({ scrollProgress }) {
  const pointsRef = useRef()
  const count = 500
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 25
      pos[i * 3 + 1] = (Math.random() - 0.5) * 25
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15 - 5
    }
    return pos
  }, [])
  const initialPositions = useMemo(() => positions.slice(), [positions])

  useFrame((state) => {
    if (!pointsRef.current) return
    const t = state.clock.elapsedTime
    const sp = scrollProgress.current
    const arr = pointsRef.current.geometry.attributes.position.array
    for (let i = 0; i < count; i++) {
      const ix = initialPositions[i * 3], iy = initialPositions[i * 3 + 1], iz = initialPositions[i * 3 + 2]
      const expand = 1 + sp * 1.5
      arr[i * 3] = ix * expand + Math.sin(t * 0.1 + i) * 0.3
      arr[i * 3 + 1] = iy * expand + Math.cos(t * 0.08 + i * 0.5) * 0.3
      arr[i * 3 + 2] = iz + sp * 5
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true
    pointsRef.current.material.opacity = 0.25 - sp * 0.2
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.018} color="#0071E3" transparent opacity={0.25} sizeAttenuation />
    </points>
  )
}

function Scene({ scrollProgress }) {
  const lightRef = useRef()
  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (lightRef.current) {
      lightRef.current.position.x = Math.sin(t * 0.2) * 6
      lightRef.current.position.z = Math.cos(t * 0.2) * 6
    }
  })
  return (
    <>
      <MainShape scrollProgress={scrollProgress} />
      <OrbitingParticles scrollProgress={scrollProgress} />
      <AmbientParticles scrollProgress={scrollProgress} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={1} color="#ffffff" />
      <pointLight ref={lightRef} position={[0, 0, 6]} intensity={3} color="#00A8E8" />
      <pointLight position={[-4, -2, -4]} intensity={1.5} color="#0071E3" />
    </>
  )
}

/* ───────── HERO SECTION ───────── */

export default function Hero({ animate = false }) {
  const heroRef = useRef()
  const scrollProgress = useRef(0)

  useEffect(() => {
    if (!animate) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 })
      tl.from('.hero-headline', { opacity: 0, y: 30, duration: 0.6, ease: 'power3.out' })
        .from('.hero-subheadline', { opacity: 0, y: 20, duration: 0.5, ease: 'power3.out' }, '-=0.2')
        .from('.hero-cta', { opacity: 0, scale: 0.95, duration: 0.4, ease: 'back.out(1.7)' }, '-=0.2')

      ScrollTrigger.create({
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => { scrollProgress.current = self.progress },
      })
    }, heroRef)
    return () => ctx.revert()
  }, [animate])

  return (
    <section ref={heroRef} className="relative w-full min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, #FFFFFF 0%, #F2F2F5 70%)' }} />
        <div className="absolute bottom-0 left-0 right-0 h-[40%] opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(#0071E3 1px, transparent 1px), linear-gradient(90deg, #0071E3 1px, transparent 1px)', backgroundSize: '60px 60px', maskImage: 'linear-gradient(to top, black, transparent)', WebkitMaskImage: 'linear-gradient(to top, black, transparent)' }} />
        <div className="absolute top-[15%] left-[10%] w-40 h-40 rounded-full bg-[#0071E3] opacity-10 blur-[80px]" />
        <div className="absolute top-[25%] right-[15%] w-56 h-56 rounded-full bg-[#00A8E8] opacity-10 blur-[100px]" />
        <div className="absolute bottom-[20%] left-[20%] w-48 h-48 rounded-full bg-[#0071E3] opacity-8 blur-[90px]" />
        <div className="absolute bottom-[30%] right-[25%] w-32 h-32 rounded-full bg-[#00A8E8] opacity-10 blur-[70px]" />
      </div>

      <div className="absolute inset-0 z-[1]">
        <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
          <Scene scrollProgress={scrollProgress} />
        </Canvas>
      </div>

      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-[1100px] mx-auto pt-20">
        <h1 className="hero-headline font-heading text-[clamp(48px,7vw,80px)] font-bold tracking-[-0.02em] leading-[1.05] text-text mb-6" style={{ opacity: animate ? undefined : 0 }}>
          Your Brand, Digitally Amplified
        </h1>
        <p className="hero-subheadline font-body text-[clamp(18px,2vw,20px)] font-medium text-text-secondary max-w-[640px] leading-relaxed mb-10" style={{ opacity: animate ? undefined : 0 }}>
          Cinematic websites that turn viewers into clients. Powered by 3D storytelling.
        </p>
        <motion.a
          href="#showcase"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className="hero-cta inline-flex items-center justify-center px-10 py-4 bg-accent text-white text-sm font-heading font-bold uppercase tracking-[0.05em] rounded-[980px] shadow-[0_0_30px_rgba(0,113,227,0.3)] hover:shadow-[0_0_50px_rgba(0,113,227,0.45)] transition-shadow"
          style={{ opacity: animate ? undefined : 0 }}
        >
          View Our Work
        </motion.a>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10">
        <div className="w-px h-10 bg-accent/40" />
        <span className="font-heading text-[11px] font-bold text-text-secondary tracking-[0.15em] uppercase">Scroll</span>
      </div>
    </section>
  )
}
