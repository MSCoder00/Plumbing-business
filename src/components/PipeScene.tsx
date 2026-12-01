import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Float, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

const METAL = { color: '#c9d4e5', metalness: 1, roughness: 0.22 }

function Pipe({
  position,
  rotation,
  length = 1.4,
  radius = 0.18,
  accent = false,
}: {
  position: [number, number, number]
  rotation?: [number, number, number]
  length?: number
  radius?: number
  accent?: boolean
}) {
  return (
    <mesh position={position} rotation={rotation} castShadow receiveShadow>
      <cylinderGeometry args={[radius, radius, length, 40]} />
      <meshStandardMaterial {...METAL} color={accent ? '#3b82f6' : METAL.color} />
    </mesh>
  )
}

function Elbow({ position, rotation }: { position: [number, number, number]; rotation: [number, number, number] }) {
  return (
    <mesh position={position} rotation={rotation} castShadow>
      <torusGeometry args={[0.19, 0.19, 24, 32, Math.PI / 2]} />
      <meshStandardMaterial {...METAL} />
    </mesh>
  )
}

function Valve() {
  return (
    <group position={[0.02, 0.28, 0.02]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.1, 0.1, 0.5, 32]} />
        <meshStandardMaterial color="#f4b400" metalness={0.85} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.32, 0]} castShadow>
        <torusGeometry args={[0.19, 0.045, 20, 40]} />
        <meshStandardMaterial color="#1d6ff2" metalness={0.5} roughness={0.35} />
      </mesh>
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[0, 0.32, 0]} rotation={[Math.PI / 2, 0, (i * Math.PI) / 2]} castShadow>
          <cylinderGeometry args={[0.018, 0.018, 0.34, 10]} />
          <meshStandardMaterial color="#1d6ff2" metalness={0.5} roughness={0.35} />
        </mesh>
      ))}
    </group>
  )
}

function Droplet({ offset }: { offset: number }) {
  const ref = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => {
    if (!ref.current) return
    const t = (clock.getElapsedTime() * 0.55 + offset) % 1
    ref.current.position.y = 0.95 - t * 1.5
    ref.current.scale.setScalar(0.75 + Math.sin(t * Math.PI) * 0.25)
  })

  return (
    <mesh ref={ref} position={[0.63, 0.9, 0.42]} castShadow>
      <sphereGeometry args={[0.055, 20, 20]} />
      <meshStandardMaterial color="#38bdf8" emissive="#0ea5e9" emissiveIntensity={0.45} metalness={0.2} roughness={0.05} transparent opacity={0.92} />
    </mesh>
  )
}

function Assembly() {
  const group = useRef<THREE.Group>(null)
  useFrame(({ clock, pointer }) => {
    if (!group.current) return
    const t = clock.getElapsedTime()
    group.current.rotation.y = t * 0.22 + pointer.x * 0.35
    group.current.rotation.x = -0.06 + Math.sin(t * 0.6) * 0.03 - pointer.y * 0.12
  })

  return (
    <group ref={group} position={[0, -0.05, 0]}>
      {/* vertical riser */}
      <Pipe position={[0, -0.5, 0]} length={1.5} />
      {/* elbow into horizontal run */}
      <Elbow position={[0.19, 0.08, 0]} rotation={[0, 0, 0]} />
      <Pipe position={[0.75, 0.27, 0]} rotation={[0, 0, Math.PI / 2]} length={1.15} />

      {/* T-junction + faucet spout */}
      <mesh position={[1.1, 0.27, 0]} castShadow>
        <sphereGeometry args={[0.2, 28, 24]} />
        <meshStandardMaterial {...METAL} />
      </mesh>
      <Pipe position={[1.1, 0.27, 0.35]} rotation={[Math.PI / 2, 0, 0]} length={0.72} radius={0.15} accent />
      <Elbow position={[1.1, 0.46, 0.6]} rotation={[Math.PI / 2, 0, 0]} />
      <Pipe position={[0.94, 0.65, 0.7]} rotation={[0, 0, Math.PI / 2]} length={0.34} radius={0.16} accent />
      <Droplet offset={0} />
      <Droplet offset={0.33} />
      <Droplet offset={0.66} />

      {/* valve on riser */}
      <Valve />

      {/* flange base */}
      <mesh position={[0, -1.26, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.34, 0.38, 0.1, 40]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.35} />
      </mesh>

      {/* floating tool box hint */}
      <RoundedBox args={[0.5, 0.3, 0.36]} radius={0.06} position={[-0.92, -0.62, 0.15]} castShadow>
        <meshStandardMaterial color="#1d6ff2" metalness={0.35} roughness={0.35} />
      </RoundedBox>
      <RoundedBox args={[0.42, 0.06, 0.3]} radius={0.03} position={[-0.92, -0.45, 0.15]} castShadow>
        <meshStandardMaterial color="#ffc93c" metalness={0.4} roughness={0.35} />
      </RoundedBox>
    </group>
  )
}

export default function PipeScene({ className = '' }: { className?: string }) {
  const dpr = useMemo<[number, number]>(() => [1, Math.min(1.75, typeof window !== 'undefined' ? window.devicePixelRatio : 1)], [])

  return (
    <div
      className={`relative h-[220px] w-full min-w-0 overflow-hidden sm:h-[360px] lg:h-[420px] ${className}`}
      role="img"
      aria-label="Animated 3D model of a plumbing pipe assembly with water droplets"
    >
      <Canvas shadows dpr={dpr} camera={{ position: [0, 0.35, 3.6], fov: 42 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.75} />
        <directionalLight position={[3, 5, 4]} intensity={2.4} castShadow shadow-mapSize={[1024, 1024]} />
        <directionalLight position={[-4, 1, -2]} intensity={0.9} color="#93c5fd" />
        <spotLight position={[0, 4, 0]} angle={0.5} intensity={1.6} color="#ffffff" penumbra={1} />

        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
          <Assembly />
        </Float>

        <ContactShadows position={[0, -1.42, 0]} opacity={0.35} scale={6} blur={2.6} far={2.4} color="#0b2b5e" />
        <Environment preset="city" />
        <fog attach="fog" args={['#f8fafc', 6, 12]} />
      </Canvas>
    </div>
  )
}
