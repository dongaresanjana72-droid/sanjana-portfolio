import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { useReducedMotion } from 'framer-motion'

const shapes = [
  { p: [-4, 2, -3], c: '#22D3EE', g: 'ico', s: 0.9 }, { p: [4.2, 1.2, -4], c: '#8B5CF6', g: 'torus', s: 0.8 },
  { p: [3, -2.5, -2], c: '#2563EB', g: 'oct', s: 0.7 }, { p: [-3.4, -2.2, -5], c: '#8B5CF6', g: 'oct', s: 0.6 }
]
function Shape({ p, c, g, s }) {
  return (
    <Float speed={1.4} rotationIntensity={1.2} floatIntensity={1.6}>
      <mesh position={p} scale={s}>
        {g === 'ico' && <icosahedronGeometry args={[1, 0]} />}
        {g === 'torus' && <torusGeometry args={[1, 0.28, 12, 36]} />}
        {g === 'oct' && <octahedronGeometry args={[1, 0]} />}
        <meshBasicMaterial color={c} wireframe transparent opacity={0.55} />
      </mesh>
    </Float>
  )
}
function Dust({ still }) {
  const ref = useRef()
  const pos = useMemo(() => Float32Array.from({ length: 900 }, () => (Math.random() - 0.5) * 18), [])
  useFrame((s, d) => {
    if (still) return
    ref.current.rotation.y += d * 0.02
    ref.current.rotation.x = s.pointer.y * 0.08
    ref.current.position.x = s.pointer.x * 0.4
  })
  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" count={300} array={pos} itemSize={3} /></bufferGeometry>
      <pointsMaterial size={0.035} color="#22D3EE" transparent opacity={0.7} />
    </points>
  )
}
export default function Scene() {
  const reduce = useReducedMotion()
  return (
    <div className="scene" aria-hidden>
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 6], fov: 55 }} frameloop={reduce ? 'demand' : 'always'}>
        <Dust still={reduce} />
        {shapes.map((s, i) => <Shape key={i} {...s} />)}
      </Canvas>
    </div>
  )
}
