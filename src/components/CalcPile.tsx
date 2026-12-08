import { useLayoutEffect, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import { isMobile } from '../lib/smooth'

const SAND = ['#d9c18d', '#c9ad78', '#e4d2a4', '#bda068', '#d2b57f']
const REPOSE = 0.675 // tan 34°, angle of repose for dry sand

/** Radius (ft) of a conical heap holding `cft` cubic feet: V = (π/3) r² h, with h = r · tan(34°). */
const heapRadius = (cft: number) => Math.cbrt(Math.max(cft, 0.5) / ((Math.PI / 3) * REPOSE))

function Heap({ r }: { r: number }) {
  const ref = useRef<THREE.InstancedMesh>(null)
  const count = isMobile() ? 2600 : 5200
  useLayoutEffect(() => {
    const mesh = ref.current
    if (!mesh) return
    const m = new THREE.Matrix4()
    const q = new THREE.Quaternion()
    const e = new THREE.Euler()
    const p = new THREE.Vector3()
    const s = new THREE.Vector3()
    const c = new THREE.Color()
    const H = r * REPOSE
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2
      const rr = r * Math.sqrt(Math.random())
      const h = H * (1 - rr / r)
      p.set(Math.cos(a) * rr, h * (0.9 + 0.1 * Math.random()), Math.sin(a) * rr)
      e.set(Math.random() * 6, Math.random() * 6, Math.random() * 6)
      q.setFromEuler(e)
      const k = 0.7 + Math.random() * 0.8
      s.set(k, k * 0.85, k)
      m.compose(p, q, s)
      mesh.setMatrixAt(i, m)
      c.set(SAND[Math.floor(Math.random() * SAND.length)])
      c.offsetHSL(0, 0, (Math.random() - 0.5) * 0.06)
      mesh.setColorAt(i, c)
    }
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  }, [r, count])
  const grain = Math.max(0.05, r * 0.034)
  const H = r * REPOSE
  return (
    <group>
      <mesh position={[0, H * 0.4, 0]}>
        <coneGeometry args={[r * 0.95, H * 0.8, 48, 1]} />
        <meshStandardMaterial color="#b3955d" roughness={1} />
      </mesh>
      <instancedMesh ref={ref} args={[undefined, undefined, count]} frustumCulled={false}>
        <icosahedronGeometry args={[grain, 0]} />
        <meshStandardMaterial flatShading roughness={1} />
      </instancedMesh>
    </group>
  )
}

/** A 5.8 ft figure for scale. */
function Person({ x }: { x: number }) {
  return (
    <group position={[x, 0, 0]}>
      <mesh position={[0, 2.35, 0]}>
        <capsuleGeometry args={[0.42, 3.2, 6, 14]} />
        <meshStandardMaterial color="#8a7d66" roughness={0.7} />
      </mesh>
      <mesh position={[0, 5.0, 0]}>
        <sphereGeometry args={[0.4, 18, 18]} />
        <meshStandardMaterial color="#a89b83" roughness={0.7} />
      </mesh>
    </group>
  )
}

function Rig({ r }: { r: number }) {
  const g = useRef<THREE.Group>(null)
  const target = useRef(new THREE.Vector3())
  useFrame(({ camera }, dt) => {
    if (g.current) g.current.rotation.y += dt * 0.18
    target.current.set(r * 0.35, r * 0.95 + 4, r * 2.1 + 9)
    camera.position.lerp(target.current, Math.min(1, dt * 3))
    camera.lookAt(r * 0.35, r * 0.28 + 1.4, 0)
  })
  return (
    <group>
      <group ref={g}>
        <Heap r={r} />
      </group>
      <Person x={r + 2.2} />
    </group>
  )
}

export default function CalcPile({ cft, active }: { cft: number; active: boolean }) {
  const r = heapRadius(cft)
  return (
    <Canvas
      camera={{ position: [4, 8, 16], fov: 34 }}
      dpr={[1, isMobile() ? 1.25 : 1.5]}
      frameloop={active ? 'always' : 'never'}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.3} />
      <directionalLight position={[8, 12, 6]} intensity={1.8} />
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={2.6} position={[0, 6, -4]} scale={[14, 5, 1]} color="#fff2dc" />
        <Lightformer form="rect" intensity={1.6} position={[-7, 2, 4]} rotation-y={Math.PI / 2} scale={[9, 3, 1]} color="#ffd9a0" />
      </Environment>
      <Rig r={r} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.005, 0]}>
        <circleGeometry args={[80, 64]} />
        <meshStandardMaterial color="#2a261f" roughness={1} />
      </mesh>
      <ContactShadows key={r.toFixed(1)} frames={2} position={[0, 0.01, 0]} opacity={0.6} scale={60} blur={2.8} far={14} resolution={256} />
    </Canvas>
  )
}
