import { useRef, type ReactNode } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import { MathUtils, Shape, type Group, type Mesh } from 'three'
import Stage from './Stage'
import { C, reducedMotion } from './palette'

const { damp } = MathUtils

type SlabProps = {
  at: [number, number]
  size: [number, number]
  color: string
  z?: number
  depth?: number
  radius?: number
}

function Slab({ at, size, color, z = 0, depth = 0.1, radius = 0.05 }: SlabProps) {
  return (
    <RoundedBox
      args={[size[0], size[1], depth]}
      radius={Math.min(radius, depth / 2.01, size[0] / 2.01, size[1] / 2.01)}
      smoothness={3}
      position={[at[0], at[1], z]}
      castShadow
      receiveShadow
    >
      <meshStandardMaterial color={color} roughness={0.38} />
    </RoundedBox>
  )
}

function Dot({ at, r, color, z = 0.08 }: { at: [number, number]; r: number; color: string; z?: number }) {
  return (
    <mesh position={[at[0], at[1], z]} rotation-x={Math.PI / 2} castShadow receiveShadow>
      <cylinderGeometry args={[r, r, 0.08, 32]} />
      <meshStandardMaterial color={color} roughness={0.38} />
    </mesh>
  )
}

const cursorShape = (() => {
  const s = new Shape()
  const pts = [[0, 0], [0, -1], [0.26, -0.76], [0.43, -1.14], [0.6, -1.06], [0.43, -0.7], [0.76, -0.7]]
  pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)))
  s.closePath()
  return s
})()

const BARS = [0.5, 0.85, 0.65, 1.1, 0.9, 1.3]

function ExplodedInterface({ apart }: { apart: boolean }) {
  const root = useRef<Group>(null)
  const layers = useRef<(Group | null)[]>([])
  const bars = useRef<(Mesh | null)[]>([])
  const knob = useRef<Group>(null)
  const cursor = useRef<Group>(null)
  const spread = useRef(1.5)
  const still = useRef(reducedMotion())
  const viewport = useThree((s) => s.viewport)
  const wide = useThree((s) => s.size.width) > 900 // matches the stacked layout breakpoint in styles.css

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05)
    const t = still.current ? 0 : state.clock.elapsedTime
    const scroll = still.current ? 0 : Math.min(window.scrollY / window.innerHeight, 1)

    // The interface comes apart further as you scroll away from it.
    spread.current = damp(spread.current, (apart ? 1 : 0) + scroll * 0.9, still.current ? 60 : 3.2, dt)
    layers.current.forEach((g, i) => {
      if (g) g.position.z = (i - 2) * (0.13 + spread.current * 0.68)
    })

    if (root.current) {
      const px = still.current ? 0 : state.pointer.x
      const py = still.current ? 0 : state.pointer.y
      root.current.rotation.x = damp(root.current.rotation.x, -0.5 - py * 0.12, 4, dt)
      root.current.rotation.y = damp(root.current.rotation.y, 0.62 + px * 0.2 + scroll * 0.35, 4, dt)
      root.current.position.y = Math.sin(t * 0.8) * 0.08
    }
    bars.current.forEach((b, i) => {
      if (!b) return
      const h = BARS[i] * (0.82 + 0.18 * Math.sin(t * 1.3 + i * 0.9))
      b.scale.y = h
      b.position.y = -1.18 + h / 2
    })
    if (knob.current) knob.current.position.x = damp(knob.current.position.x, Math.sin(t * 0.9) > 0 || still.current ? 0.13 : -0.13, 9, dt)
    if (cursor.current) {
      cursor.current.position.x = 1.15 + Math.sin(t * 0.7) * 0.5
      cursor.current.position.y = -0.35 + Math.sin(t * 1.1) * 0.32
    }
  })

  const layer = (i: number, children: ReactNode) => (
    <group ref={(g) => { layers.current[i] = g }}>{children}</group>
  )

  const scale = wide ? Math.min(viewport.width / 13.6, 0.98) : Math.min(viewport.width / 7.4, 1)

  return (
    <group position={[wide ? viewport.width * 0.215 : 0, wide ? -0.1 : 0, 0]} scale={scale}>
      <group ref={root} rotation={[-0.5, 0.62, 0.06]}>
        {layer(0, <Slab at={[0, 0]} size={[5.4, 3.7]} color={C.ink} depth={0.16} radius={0.08} />)}

        {layer(1, <>
          <Slab at={[0, 0]} size={[5.1, 3.4]} color={C.white} />
          <Dot at={[-2.32, 1.48]} r={0.075} color={C.coral} />
          <Dot at={[-2.08, 1.48]} r={0.075} color={C.sun} />
          <Dot at={[-1.84, 1.48]} r={0.075} color={C.cobalt} />
          <Slab at={[0.45, 1.48]} size={[3.5, 0.2]} color={C.mist} z={0.07} depth={0.06} />
        </>)}

        {layer(2, <>
          <Slab at={[-1.95, -0.2]} size={[0.95, 2.75]} color={C.cobalt} />
          <Slab at={[0.55, 0.65]} size={[3.7, 1.05]} color={C.sky} />
          <Slab at={[-0.32, -0.92]} size={[1.96, 1.32]} color={C.mist} />
          <Slab at={[1.57, -0.92]} size={[1.66, 1.32]} color={C.sun} />
        </>)}

        {layer(3, <>
          {[0.85, 0.5, 0.15, -0.2].map((y, i) => (
            <Slab key={y} at={[-1.95, y]} size={[0.62, 0.15]} color={i === 1 ? C.sun : C.white} depth={0.08} />
          ))}
          <Slab at={[-0.3, 0.86]} size={[1.6, 0.24]} color={C.ink} />
          <Slab at={[-0.5, 0.52]} size={[1.2, 0.13]} color={C.white} depth={0.08} />
          <Dot at={[1.75, 0.65]} r={0.34} color={C.white} />
          {BARS.map((h, i) => (
            <mesh key={i} ref={(m) => { bars.current[i] = m }} position={[-1.08 + i * 0.3, -1.18 + h / 2, 0]} scale-y={h} castShadow receiveShadow>
              <boxGeometry args={[0.19, 0.8, 0.12]} />
              <meshStandardMaterial color={i === 5 ? C.coral : C.cobalt} roughness={0.38} />
            </mesh>
          ))}
        </>)}

        {layer(4, <>
          <Slab at={[1.57, -1.2]} size={[1.2, 0.36]} color={C.coral} depth={0.16} radius={0.07} />
          <Slab at={[1.35, -0.62]} size={[0.62, 0.3]} color={C.ink} depth={0.14} radius={0.06} />
          <group position={[1.35, -0.62, 0.07]}>
            <group ref={knob}><Dot at={[0, 0]} r={0.1} color={C.white} z={0.03} /></group>
          </group>
          <group ref={cursor} position={[1.15, -0.35, 0.35]} scale={0.62}>
            <mesh castShadow>
              <extrudeGeometry args={[cursorShape, { depth: 0.12, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3 }]} />
              <meshStandardMaterial color={C.ink} roughness={0.3} />
            </mesh>
          </group>
        </>)}
      </group>
    </group>
  )
}

export default function HeroScene({ apart }: { apart: boolean }) {
  return (
    <Stage
      className="hero-stage"
      label="A 3D web interface separated into its layers: frame, page, layout, content and controls"
      camera={{ position: [0, 0, 13], fov: 32 }}
    >
      <ExplodedInterface apart={apart} />
    </Stage>
  )
}
