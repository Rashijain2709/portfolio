import { useRef, type ReactNode } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import { MathUtils, type Group, type Mesh } from 'three'
import Stage from './Stage'
import { C, reducedMotion } from './palette'
import type { ProjectId } from '../data'

type V3 = [number, number, number]

const Mat = ({ color, roughness = 0.38 }: { color: string; roughness?: number }) => (
  <meshStandardMaterial color={color} roughness={roughness} />
)

function Box({ size, at = [0, 0, 0], color, r = 0.05 }: { size: V3; at?: V3; color: string; r?: number }) {
  return (
    <RoundedBox args={size} radius={Math.min(r, Math.min(...size) / 2.01)} smoothness={3} position={at} castShadow receiveShadow>
      <Mat color={color} />
    </RoundedBox>
  )
}

/** Runs a callback with elapsed time, frozen for people who prefer reduced motion. */
function useTime(fn: (t: number) => void) {
  const still = useRef(reducedMotion())
  useFrame((s) => fn(still.current ? 1 : s.clock.elapsedTime))
}

/** A planning board: one row per person, with a bar showing how much of their time is booked. */
function PlanningBoard() {
  const bars = useRef<(Group | null)[]>([])
  const rows = [C.coral, C.cobalt, C.sun]
  useTime((t) => bars.current.forEach((g, i) => {
    if (g) g.scale.x = 0.62 + Math.sin(t * 0.9 + i * 1.9) * 0.32
  }))
  return (
    <group rotation-y={-0.3}>
      <Box size={[3.7, 2.9, 0.2]} color={C.ink} r={0.09} />
      <Box size={[3.4, 2.6, 0.1]} at={[0, 0, 0.1]} color={C.white} r={0.05} />
      {rows.map((color, i) => (
        <group key={color} position={[0, (1 - i) * 0.8 + 0.06, 0.2]}>
          <mesh position={[-1.25, 0.14, 0.08]} castShadow>
            <sphereGeometry args={[0.16, 28, 28]} /><Mat color={color} />
          </mesh>
          <mesh position={[-1.25, -0.2, 0.06]} castShadow>
            <capsuleGeometry args={[0.16, 0.16, 8, 24]} /><Mat color={color} />
          </mesh>
          <Box size={[2.2, 0.36, 0.08]} at={[0.35, 0, 0]} color={C.sky} />
          <group ref={(g) => { bars.current[i] = g }} position={[-0.75, 0, 0.1]}>
            <Box size={[2.2, 0.36, 0.18]} at={[1.1, 0, 0]} color={color} />
          </group>
        </group>
      ))}
    </group>
  )
}

/** A shopping bag with a swinging price tag. */
function ShoppingBag() {
  const tag = useRef<Group>(null)
  useTime((t) => { if (tag.current) tag.current.rotation.z = Math.sin(t * 1.8) * 0.28 })
  return (
    <group position-y={-0.45} rotation-y={-0.35}>
      <Box size={[2.3, 2.5, 1.1]} color={C.coral} r={0.08} />
      <Box size={[2.1, 0.08, 0.9]} at={[0, 1.24, 0]} color={C.ink} r={0.03} />
      <Box size={[2.33, 0.34, 1.13]} at={[0, -0.85, 0]} color={C.sun} r={0.04} />
      {[0.42, -0.42].map((z) => (
        <mesh key={z} position={[0, 1.2, z]} castShadow>
          <torusGeometry args={[0.58, 0.065, 16, 48, Math.PI]} /><Mat color={C.ink} />
        </mesh>
      ))}
      <group ref={tag} position={[0.58, 1.18, 0.6]}>
        <Box size={[0.04, 0.5, 0.03]} at={[0, -0.25, 0]} color={C.ink} r={0.01} />
        <Box size={[0.62, 0.86, 0.08]} at={[0, -0.88, 0.02]} color={C.white} />
        <Box size={[0.4, 0.1, 0.05]} at={[0, -0.78, 0.07]} color={C.cobalt} r={0.02} />
        <Box size={[0.26, 0.1, 0.05]} at={[-0.07, -1.0, 0.07]} color={C.sky} r={0.02} />
      </group>
    </group>
  )
}

/** Slanted stripes shared by both bars of the clapperboard. */
function Stripes({ y }: { y: number }) {
  return [-1.2, -0.6, 0, 0.6, 1.2].map((x) => (
    <group key={x} position={[x, y, 0]} rotation-z={-0.5}>
      <Box size={[0.24, 0.4, 0.27]} color={C.white} r={0.02} />
    </group>
  ))
}

function Clapperboard() {
  const arm = useRef<Group>(null)
  useTime((t) => {
    // Opens slowly, then snaps shut.
    const p = (t % 3.2) / 3.2
    const open = p < 0.72 ? Math.sin((p / 0.72) * (Math.PI / 2)) : Math.max(0, 1 - (p - 0.72) / 0.06)
    if (arm.current) arm.current.rotation.z = 0.04 + open * 0.42
  })
  return (
    <group position-y={-0.55} rotation-y={-0.3}>
      <Box size={[3.1, 1.85, 0.22]} at={[0, -0.35, 0]} color={C.ink} r={0.07} />
      <Box size={[3.1, 0.42, 0.24]} at={[0, 0.8, 0]} color={C.cobalt} r={0.04} />
      <Stripes y={0.8} />
      <group ref={arm} position={[-1.5, 1.03, 0]}>
        <group position={[1.5, 0.22, 0]}>
          <Box size={[3.1, 0.42, 0.24]} color={C.cobalt} r={0.04} />
          <Stripes y={0} />
        </group>
      </group>
      <mesh position={[-1.42, 1.03, 0.14]} rotation-x={Math.PI / 2} castShadow>
        <cylinderGeometry args={[0.1, 0.1, 0.12, 28]} />
        <Mat color={C.sun} />
      </mesh>
      <mesh position={[0, -0.35, 0.14]} rotation-x={Math.PI / 2} castShadow receiveShadow>
        <cylinderGeometry args={[0.58, 0.58, 0.12, 48]} />
        <Mat color={C.coral} />
      </mesh>
      <mesh position={[0.05, -0.35, 0.24]} rotation={[Math.PI / 2, Math.PI / 2, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.1, 3]} />
        <Mat color={C.white} />
      </mesh>
    </group>
  )
}

function Posts() {
  const pages = useRef<(Group | null)[]>([])
  useTime((t) => pages.current.forEach((g, i) => {
    if (g) g.position.y = (i - 1) * 0.3 + Math.sin(t * 1.2 + i) * 0.06
  }))
  return (
    <group rotation={[0.1, -0.35, 0]}>
      {[C.coral, C.cobalt, C.white].map((color, i) => (
        <group key={color} ref={(g) => { pages.current[i] = g }} position={[(i - 1) * 0.5, 0, (i - 1) * 0.75]}>
          <Box size={[2.2, 2.9, 0.14]} color={color} r={0.07} />
          <Box size={[1.7, 0.85, 0.08]} at={[0, 0.75, 0.1]} color={i === 2 ? C.sun : C.sky} />
          {[0, -0.3, -0.6, -0.9].map((y, k) => (
            <Box key={y} size={[k === 3 ? 1 : 1.7, 0.12, 0.06]} at={[k === 3 ? -0.35 : 0, y, 0.09]} color={i === 2 ? C.ink : C.white} />
          ))}
        </group>
      ))}
    </group>
  )
}

function Globe() {
  const orbit = useRef<Group>(null)
  useTime((t) => { if (orbit.current) orbit.current.rotation.y = t * 0.7 })
  return (
    <group position-y={-0.35}>
      <mesh castShadow receiveShadow>
        <sphereGeometry args={[1.25, 48, 48]} />
        <Mat color={C.cobalt} />
      </mesh>
      {[-0.65, 0, 0.65].map((y) => (
        <mesh key={y} position-y={y} rotation-x={Math.PI / 2}>
          <torusGeometry args={[Math.sqrt(1.25 ** 2 - y * y), 0.03, 12, 64]} />
          <Mat color={C.sky} />
        </mesh>
      ))}
      <group position-y={1.3} rotation-z={-0.14}>
        <mesh castShadow><cylinderGeometry args={[0.72, 0.78, 0.45, 40]} /><Mat color={C.ink} /></mesh>
        <group position-y={0.28} rotation-y={Math.PI / 4}>
          <Box size={[1.75, 0.12, 1.75]} color={C.ink} />
          <Box size={[0.07, 0.75, 0.07]} at={[0.82, -0.36, 0.82]} color={C.sun} />
        </group>
        <mesh position-y={0.38}><sphereGeometry args={[0.09, 20, 20]} /><Mat color={C.sun} /></mesh>
      </group>
      <group rotation-z={0.3}>
        <group ref={orbit}>
          {[C.coral, C.sun, C.white].map((c, i) => {
            const a = (i / 3) * Math.PI * 2
            return (
              <mesh key={c} position={[Math.cos(a) * 1.95, 0, Math.sin(a) * 1.95]} castShadow>
                <sphereGeometry args={[0.2, 28, 28]} /><Mat color={c} />
              </mesh>
            )
          })}
        </group>
      </group>
    </group>
  )
}

function Parcel({ size, at, color, tape }: { size: number; at: V3; color: string; tape: string }) {
  return (
    <group position={at}>
      <Box size={[size, size, size]} color={color} r={0.07} />
      <Box size={[size * 0.2, size + 0.03, size + 0.03]} color={tape} r={0.02} />
      <Box size={[size * 0.34, size * 0.2, 0.03]} at={[size * 0.27, -size * 0.28, size / 2 + 0.01]} color={C.white} r={0.01} />
    </group>
  )
}

function Parcels() {
  const top = useRef<Group>(null)
  useTime((t) => {
    if (!top.current) return
    top.current.position.y = 1.35 + Math.abs(Math.sin(t * 1.5)) * 0.35
    top.current.rotation.y = 0.4 + Math.sin(t * 0.75) * 0.2
  })
  return (
    <group position-y={-0.3}>
      <Parcel size={1.6} at={[-0.7, -0.6, 0]} color={C.sun} tape={C.coral} />
      <Parcel size={1.25} at={[0.85, -0.775, 0.3]} color={C.cobalt} tape={C.sky} />
      <group ref={top} position={[-0.35, 1.35, 0]}><Parcel size={1.05} at={[0, 0, 0]} color={C.coral} tape={C.ink} /></group>
    </group>
  )
}

function Dial() {
  const long = useRef<Group>(null)
  const short = useRef<Group>(null)
  useTime((t) => {
    if (long.current) long.current.rotation.z = -t * 0.9
    if (short.current) short.current.rotation.z = -t * 0.075 - 1
  })
  return (
    <group rotation-x={-0.1}>
      <mesh rotation-x={Math.PI / 2} castShadow receiveShadow>
        <cylinderGeometry args={[1.65, 1.65, 0.35, 72]} /><Mat color={C.coral} />
      </mesh>
      {[1, -1].map((side) => (
        <group key={side} rotation-y={side === 1 ? 0 : Math.PI}>
          <mesh position-z={0.17} rotation-x={Math.PI / 2} receiveShadow>
            <cylinderGeometry args={[1.42, 1.42, 0.06, 72]} /><Mat color={C.white} />
          </mesh>
          {Array.from({ length: 12 }, (_, i) => (
            <group key={i} rotation-z={(i / 12) * Math.PI * 2}>
              <Box size={[i % 3 ? 0.06 : 0.13, i % 3 ? 0.16 : 0.28, 0.06]} at={[0, 1.18, 0.22]} color={i % 3 ? C.sky : C.ink} r={0.02} />
            </group>
          ))}
        </group>
      ))}
      <group ref={long} position-z={0.32}><Box size={[0.09, 1.05, 0.07]} at={[0, 0.42, 0]} color={C.cobalt} /></group>
      <group ref={short} position-z={0.26}><Box size={[0.14, 0.72, 0.07]} at={[0, 0.28, 0]} color={C.ink} /></group>
      <mesh position-z={0.36} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.12, 0.12, 0.1, 28]} /><Mat color={C.sun} /></mesh>
    </group>
  )
}

function Record() {
  const disc = useRef<Group>(null)
  const bars = useRef<(Mesh | null)[]>([])
  const N = 28
  useTime((t) => {
    if (disc.current) disc.current.rotation.y = -t * 1.1
    bars.current.forEach((b, i) => {
      if (!b) return
      const h = 0.25 + 0.55 * Math.abs(Math.sin(t * 2.1 + i * 0.8) * Math.cos(t * 0.9 + i * 0.35))
      b.scale.y = h
      b.position.y = h / 2
    })
  })
  return (
    <group rotation-x={0.12} position-y={-0.2}>
      <group ref={disc}>
        <mesh castShadow receiveShadow><cylinderGeometry args={[1.5, 1.5, 0.12, 80]} /><Mat color={C.ink} roughness={0.25} /></mesh>
        {[0.75, 0.95, 1.15, 1.35].map((r) => (
          <mesh key={r} position-y={0.06} rotation-x={Math.PI / 2}><torusGeometry args={[r, 0.012, 8, 80]} /><Mat color="#46527a" /></mesh>
        ))}
        <mesh position-y={0.05}><cylinderGeometry args={[0.52, 0.52, 0.1, 48]} /><Mat color={C.sun} /></mesh>
        <Box size={[0.5, 0.04, 0.1]} at={[0, 0.11, 0.24]} color={C.ink} r={0.01} />
        <mesh position-y={0.08}><cylinderGeometry args={[0.07, 0.07, 0.14, 24]} /><Mat color={C.white} /></mesh>
      </group>
      {Array.from({ length: N }, (_, i) => {
        const a = (i / N) * Math.PI * 2
        return (
          <mesh key={i} ref={(m) => { bars.current[i] = m }} position={[Math.cos(a) * 1.95, 0.2, Math.sin(a) * 1.95]} rotation-y={-a} castShadow>
            <boxGeometry args={[0.14, 1, 0.24]} />
            <Mat color={[C.coral, C.cobalt, C.sky, C.white][i % 4]} />
          </mesh>
        )
      })}
    </group>
  )
}

const MODELS: Record<ProjectId, () => ReactNode> = {
  resources: PlanningBoard,
  shopper: ShoppingBag,
  movies: Clapperboard,
  weblog: Posts,
  edusphere: Globe,
  quantum: Parcels,
  agepulse: Dial,
  spotify: Record,
}

type Drag = { angle: number; velocity: number; held: boolean }

function Turntable({ id, drag }: { id: ProjectId; drag: { current: Drag } }) {
  const ref = useRef<Group>(null)
  const viewport = useThree((s) => s.viewport)
  const still = useRef(reducedMotion())
  const shown = useRef(id)
  const pop = useRef(0)
  const Model = MODELS[id]
  const fit = Math.min(viewport.width / 5.2, viewport.height / 5, 1.25)

  useFrame((state, delta) => {
    if (!ref.current) return
    const dt = Math.min(delta, 0.05)
    if (shown.current !== id) {
      shown.current = id
      pop.current = 0
      drag.current.angle = 0
      drag.current.velocity = 0
    }
    pop.current = still.current ? 1 : MathUtils.damp(pop.current, 1, 7, dt)
    const d = drag.current
    if (!d.held) {
      d.angle += d.velocity * dt
      d.velocity = MathUtils.damp(d.velocity, 0, 2.5, dt)
    }
    const sway = still.current ? 0 : Math.sin(state.clock.elapsedTime * 0.5) * 0.3
    ref.current.scale.setScalar(fit * (0.5 + 0.5 * pop.current))
    ref.current.rotation.set(0.32, d.angle + sway + (1 - pop.current) * -1.8, 0)
  })

  return <group ref={ref}><Model /></group>
}

export default function ProjectScene({ id, name }: { id: ProjectId; name: string }) {
  const drag = useRef<Drag>({ angle: 0, velocity: 0, held: false })
  const last = useRef({ x: 0, t: 0 })
  const release = () => { drag.current.held = false }

  return (
    <div
      className="project-drag"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId)
        drag.current.held = true
        drag.current.velocity = 0
        last.current = { x: e.clientX, t: e.timeStamp }
      }}
      onPointerMove={(e) => {
        if (!drag.current.held) return
        const turn = (e.clientX - last.current.x) * 0.01
        const dt = Math.max((e.timeStamp - last.current.t) / 1000, 0.008)
        drag.current.angle += turn
        drag.current.velocity = MathUtils.clamp(turn / dt, -8, 8)
        last.current = { x: e.clientX, t: e.timeStamp }
      }}
      onPointerUp={release}
      onPointerCancel={release}
    >
      <Stage className="project-stage" label={`A 3D object representing ${name}`} camera={{ position: [0, 0, 11], fov: 32 }}>
        <Turntable id={id} drag={drag} />
      </Stage>
    </div>
  )
}
