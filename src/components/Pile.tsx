import { useLayoutEffect, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import type { Kind } from '../data'
import { isMobile } from '../lib/smooth'

interface Spec {
  count: number
  size: number
  geo: 'ico' | 'oct' | 'dod'
  colors: string[]
  R: number
  H: number
}

const SPECS: Record<Exclude<Kind, 'brick'>, Spec> = {
  river: { count: 9000, size: 0.05, geo: 'ico', colors: ['#d9c18d', '#c9ad78', '#e4d2a4', '#bda068', '#d2b57f'], R: 2.3, H: 1.55 },
  msand: { count: 8000, size: 0.06, geo: 'oct', colors: ['#b59a6e', '#a68a60', '#c3a97f', '#8f7a58', '#b8a27a'], R: 2.3, H: 1.5 },
  agg: { count: 3200, size: 0.14, geo: 'dod', colors: ['#6e6c67', '#827f78', '#5a5851', '#938f86', '#757169'], R: 2.2, H: 1.4 },
  kankara: { count: 3600, size: 0.11, geo: 'dod', colors: ['#9c5a3a', '#8a4d31', '#b06b47', '#7a4a35', '#a4694a'], R: 2.3, H: 1.2 },
}

function Heap({ kind }: { kind: Exclude<Kind, 'brick'> }) {
  const ref = useRef<THREE.InstancedMesh>(null)
  const s = SPECS[kind]
  const count = isMobile() ? Math.floor(s.count * 0.55) : s.count

  useLayoutEffect(() => {
    const mesh = ref.current
    if (!mesh) return
    const m = new THREE.Matrix4()
    const q = new THREE.Quaternion()
    const e = new THREE.Euler()
    const pos = new THREE.Vector3()
    const sc = new THREE.Vector3()
    const col = new THREE.Color()
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2
      const r = s.R * Math.sqrt(Math.random())
      const h = s.H * Math.pow(Math.max(0, 1 - r / s.R), 1.1)
      const y = h * (0.78 + 0.22 * Math.random()) + s.size * 0.5
      pos.set(Math.cos(a) * r, y, Math.sin(a) * r)
      e.set(Math.random() * 6, Math.random() * 6, Math.random() * 6)
      q.setFromEuler(e)
      const k = 0.6 + Math.random() * 0.9
      sc.set(k, k * (0.7 + Math.random() * 0.5), k)
      m.compose(pos, q, sc)
      mesh.setMatrixAt(i, m)
      col.set(s.colors[Math.floor(Math.random() * s.colors.length)])
      col.offsetHSL(0, 0, (Math.random() - 0.5) * 0.06)
      mesh.setColorAt(i, col)
    }
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  }, [count, s])

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]} frustumCulled={false}>
      {s.geo === 'ico' && <icosahedronGeometry args={[s.size, 0]} />}
      {s.geo === 'oct' && <octahedronGeometry args={[s.size, 0]} />}
      {s.geo === 'dod' && <dodecahedronGeometry args={[s.size, 0]} />}
      <meshStandardMaterial flatShading roughness={1} metalness={0} />
    </instancedMesh>
  )
}

function Bricks() {
  const ref = useRef<THREE.InstancedMesh>(null)
  const L = 0.45
  const W = 0.2
  const T = 0.15
  const stacks = [
    { x: -1.15, layers: 11 },
    { x: 1.15, layers: 8 },
  ]
  const total = stacks.reduce((n, s) => n + s.layers * 36, 0)

  useLayoutEffect(() => {
    const mesh = ref.current
    if (!mesh) return
    const m = new THREE.Matrix4()
    const q = new THREE.Quaternion()
    const e = new THREE.Euler()
    const pos = new THREE.Vector3()
    const sc = new THREE.Vector3(1, 1, 1)
    const col = new THREE.Color()
    const reds = ['#b34a27', '#a8431f', '#bf5430', '#9c3d1d', '#b8502b']
    let i = 0
    for (const st of stacks) {
      for (let y = 0; y < st.layers; y++) {
        const even = y % 2 === 0
        const cols = even ? 4 : 9
        const rows = even ? 9 : 4
        const sx = even ? L : W
        const sz = even ? W : L
        for (let cx = 0; cx < cols; cx++) {
          for (let cz = 0; cz < rows; cz++) {
            pos.set(
              st.x + (cx - (cols - 1) / 2) * (sx + 0.012) + (Math.random() - 0.5) * 0.012,
              T / 2 + y * (T + 0.004),
              (cz - (rows - 1) / 2) * (sz + 0.012) + (Math.random() - 0.5) * 0.012,
            )
            e.set(0, even ? 0 : Math.PI / 2, 0)
            e.y += (Math.random() - 0.5) * 0.03
            q.setFromEuler(e)
            m.compose(pos, q, sc)
            mesh.setMatrixAt(i, m)
            col.set(reds[Math.floor(Math.random() * reds.length)])
            col.offsetHSL(0, 0, (Math.random() - 0.5) * 0.05)
            mesh.setColorAt(i, col)
            i++
          }
        }
      }
    }
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    // eslint-disable-next-line
  }, [])

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, total]} frustumCulled={false}>
      <boxGeometry args={[L, T, W]} />
      <meshStandardMaterial roughness={0.95} metalness={0} />
    </instancedMesh>
  )
}

export default function Pile({ kind, active }: { kind: Kind; active: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 3.2, 8.4], fov: 38 }}
      dpr={[1, isMobile() ? 1.25 : 1.5]}
      frameloop={active ? 'always' : 'never'}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.5} />
      <hemisphereLight args={['#fff1d6', '#3a2e1d', 0.5]} />
      <directionalLight position={[4, 6, 3]} intensity={2.2} />
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={2.4} position={[0, 6, -4]} scale={[14, 5, 1]} color="#fff2dc" />
        <Lightformer form="rect" intensity={1.6} position={[-7, 2, 4]} rotation-y={Math.PI / 2} scale={[9, 3, 1]} color="#ffd9a0" />
      </Environment>
      <ContactShadows key={`shadow-${kind}`} frames={2} position={[0, 0.01, 0]} opacity={0.55} scale={12} blur={2.4} far={3} resolution={256} />
      <group key={kind}>{kind === 'brick' ? <Bricks /> : <Heap kind={kind} />}</group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <circleGeometry args={[3.6, 64]} />
        <meshStandardMaterial color="#2e2a22" roughness={1} />
      </mesh>
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.9}
        minPolarAngle={0.85}
        maxPolarAngle={1.45}
        target={[0, 0.7, 0]}
      />
    </Canvas>
  )
}
