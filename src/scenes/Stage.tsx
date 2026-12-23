import { Component, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'

/** If WebGL is unavailable the page still works; only the 3D disappears. */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

type Props = {
  children: ReactNode
  className?: string
  label: string
  camera: { position: [number, number, number]; fov: number }
}

/** Shared canvas: mounts when near the viewport and stops rendering when off screen. */
export default function Stage({ children, className, label, camera }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting)
        if (entry.isIntersecting) setMounted(true)
      },
      { rootMargin: '250px' },
    )
    io.observe(ref.current!)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className={className} role="img" aria-label={label}>
      {mounted && (
        <SceneBoundary>
          <Canvas
            shadows="percentage"
            flat
            dpr={[1, 1.75]}
            camera={camera}
            frameloop={visible ? 'always' : 'never'}
            gl={{ antialias: true, alpha: true }}
          >
            <ambientLight intensity={0.7} />
            <directionalLight
              position={[5, 8, 9]}
              intensity={2}
              castShadow
              shadow-mapSize={[1024, 1024]}
              shadow-camera-left={-8}
              shadow-camera-right={8}
              shadow-camera-top={8}
              shadow-camera-bottom={-8}
              shadow-bias={-0.0004}
              shadow-normalBias={0.03}
            />
            <Environment resolution={128} frames={1}>
              <Lightformer intensity={2.2} position={[0, 6, 3]} scale={[10, 5, 1]} />
              <Lightformer intensity={1.2} position={[-6, 1, 4]} scale={[4, 8, 1]} color="#cfdaff" />
              <Lightformer intensity={1} position={[6, -1, 4]} scale={[4, 8, 1]} color="#ffe6da" />
            </Environment>
            <Suspense fallback={null}>{children}</Suspense>
          </Canvas>
        </SceneBoundary>
      )}
    </div>
  )
}
