import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import { CanvasTexture, MathUtils, SRGBColorSpace, type Group } from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import Stage from './Stage'
import { C, reducedMotion } from './palette'
import { skills, type SkillGroup } from '../data'

export const GROUP_COLORS: Record<SkillGroup, { key: string; text: string }> = {
  Language: { key: C.white, text: C.ink },
  Interface: { key: C.berry, text: C.white },
  'State & data': { key: C.coral, text: C.ink },
  Backend: { key: C.sun, text: C.ink },
  Tools: { key: C.sky, text: C.ink },
}

/** A keycap: a rounded box whose sides taper toward the top. */
const keycap = (() => {
  const h = 0.62
  const geo = new RoundedBoxGeometry(1, h, 1, 5, 0.1)
  const p = geo.attributes.position
  for (let i = 0; i < p.count; i++) {
    const k = 1 - 0.2 * (p.getY(i) / h + 0.5)
    p.setX(i, p.getX(i) * k)
    p.setZ(i, p.getZ(i) * k)
  }
  return geo
})()

function makeLabel(text: string, color: string) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 256
  const ctx = canvas.getContext('2d')!
  let size = 84
  const font = () => `700 ${size}px "Bricolage Grotesque Variable", sans-serif`
  ctx.font = font()
  while (ctx.measureText(text).width > 200) {
    size -= 2
    ctx.font = font()
  }
  ctx.fillStyle = color
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(text, 128, 134)
  const tex = new CanvasTexture(canvas)
  tex.colorSpace = SRGBColorSpace
  tex.anisotropy = 8
  return tex
}

function useFontReady() {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    let live = true
    document.fonts
      .load('700 48px "Bricolage Grotesque Variable"')
      .catch(() => undefined)
      .then(() => live && setReady(true))
    return () => { live = false }
  }, [])
  return ready
}

type KeyProps = { index: number; x: number; z: number; active: boolean; onSelect: (i: number) => void }

function Key({ index, x, z, active, onSelect }: KeyProps) {
  const skill = skills[index]
  const colors = GROUP_COLORS[skill.group]
  const ref = useRef<Group>(null)
  const start = useRef<number | null>(null)
  const still = useRef(reducedMotion())
  const label = useMemo(() => makeLabel(skill.cap, colors.text), [skill.cap, colors.text])
  useEffect(() => () => label.dispose(), [label])

  useFrame((state, delta) => {
    if (!ref.current) return
    start.current ??= state.clock.elapsedTime
    const landed = still.current || state.clock.elapsedTime - start.current > index * 0.035
    const target = !landed ? 2.5 : active ? -0.2 : 0
    ref.current.position.y = still.current
      ? target
      : MathUtils.damp(ref.current.position.y, target, active ? 22 : 9, Math.min(delta, 0.05))
  })

  const select = (e: ThreeEvent<PointerEvent | MouseEvent>) => {
    e.stopPropagation()
    onSelect(index)
  }

  return (
    <group ref={ref} position={[x, 2.5, z]}>
      <mesh
        geometry={keycap}
        castShadow
        receiveShadow
        onPointerOver={(e) => { select(e); document.body.style.cursor = 'pointer' }}
        onPointerOut={() => { document.body.style.cursor = '' }}
        onClick={select}
      >
        <meshStandardMaterial color={colors.key} roughness={0.42} />
      </mesh>
      <mesh position-y={0.314} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[0.76, 0.76]} />
        <meshBasicMaterial map={label} transparent toneMapped={false} polygonOffset polygonOffsetFactor={-2} />
      </mesh>
    </group>
  )
}

function Keyboard({ active, onSelect }: { active: number; onSelect: (i: number) => void }) {
  const ready = useFontReady()
  const viewport = useThree((s) => s.viewport)
  const root = useRef<Group>(null)
  const still = useRef(reducedMotion())
  const cols = viewport.aspect > 1.05 ? 7 : 3
  const rows = Math.ceil(skills.length / cols)
  // A short last row is centred.
  const inRow = (i: number) => Math.min(cols, skills.length - Math.floor(i / cols) * cols)
  const pitch = 1.08
  const w = cols * pitch
  const d = rows * pitch
  const tilt = cols === 7 ? 0.98 : 1.12

  useEffect(() => () => { document.body.style.cursor = '' }, [])

  useFrame((state, delta) => {
    if (!root.current || still.current) return
    const dt = Math.min(delta, 0.05)
    root.current.rotation.x = MathUtils.damp(root.current.rotation.x, tilt - state.pointer.y * 0.08, 4, dt)
    root.current.rotation.z = MathUtils.damp(root.current.rotation.z, -state.pointer.x * 0.06, 4, dt)
  })

  const scale = Math.min(viewport.width / (w + 0.9), viewport.height / (d + 1))

  return (
    <group ref={root} rotation-x={tilt} scale={scale}>
      <RoundedBox args={[w + 0.42, 0.5, d + 0.42]} radius={0.18} smoothness={4} position-y={-0.52} castShadow receiveShadow>
        <meshStandardMaterial color="#4a1f4a" roughness={0.5} />
      </RoundedBox>
      {ready &&
        skills.map((s, i) => (
          <Key
            key={s.name}
            index={i}
            x={((i % cols) - (inRow(i) - 1) / 2) * pitch}
            z={(Math.floor(i / cols) - (rows - 1) / 2) * pitch}
            active={active === i}
            onSelect={onSelect}
          />
        ))}
    </group>
  )
}

export default function KeyboardScene(props: { active: number; onSelect: (i: number) => void }) {
  return (
    <Stage
      className="keyboard-stage"
      label="A 3D keyboard with one key for each skill. The same skills are listed as buttons nearby."
      camera={{ position: [0, 0, 20], fov: 21 }}
    >
      <Keyboard {...props} />
    </Stage>
  )
}
