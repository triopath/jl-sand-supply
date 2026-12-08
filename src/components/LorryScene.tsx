import { useLayoutEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer, OrbitControls, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { isMobile } from '../lib/smooth'

const CFG = [
  { axles: 2, L: 3.8, fill: 0.78 },
  { axles: 3, L: 4.8, fill: 0.92 },
  { axles: 4, L: 6.0, fill: 1 },
]
const SAND = ['#d9c18d', '#c9ad78', '#e4d2a4', '#bda068', '#d2b57f']
const RED = '#b34a27'
const CREAM = '#eadfc6'
const DARK = '#1b1914'

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))

function Paint({ color }: { color: string }) {
  return <meshPhysicalMaterial color={color} roughness={0.38} metalness={0.15} clearcoat={1} clearcoatRoughness={0.18} />
}

function Wheel({ x, z, side }: { x: number; z: number; side: number }) {
  return (
    <group position={[x, 0.5, z]} rotation={[Math.PI / 2, 0, 0]}>
      <mesh>
        <cylinderGeometry args={[0.5, 0.5, 0.3, 28]} />
        <meshStandardMaterial color="#14120f" roughness={0.95} />
      </mesh>
      <mesh position={[0, side * 0.01, 0]}>
        <cylinderGeometry args={[0.52, 0.52, 0.18, 28]} />
        <meshStandardMaterial color="#1c1a15" roughness={0.9} />
      </mesh>
      <mesh position={[0, side * 0.16, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 0.04, 20]} />
        <meshStandardMaterial color="#b9b3a3" metalness={0.85} roughness={0.3} />
      </mesh>
      <mesh position={[0, side * 0.18, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.04, 12]} />
        <meshStandardMaterial color="#6d6a60" metalness={0.8} roughness={0.4} />
      </mesh>
    </group>
  )
}

function Mound({ L, fill }: { L: number; fill: number }) {
  const ref = useRef<THREE.InstancedMesh>(null)
  const count = Math.floor(L * fill * (isMobile() ? 480 : 820))
  useLayoutEffect(() => {
    const mesh = ref.current
    if (!mesh) return
    const m = new THREE.Matrix4()
    const q = new THREE.Quaternion()
    const e = new THREE.Euler()
    const p = new THREE.Vector3()
    const s = new THREE.Vector3()
    const c = new THREE.Color()
    const half = L / 2 - 0.14
    for (let i = 0; i < count; i++) {
      const u = (Math.random() * 2 - 1) * half
      const v = (Math.random() * 2 - 1) * 0.72
      const uu = u / half
      const vv = v / 0.72
      const mound = fill * 0.34 * Math.pow(Math.max(0, 1 - uu * uu), 0.8) * (1 - vv * vv * 0.5)
      p.set(u - L / 2, 0.7 + mound + Math.random() * 0.04, v)
      e.set(Math.random() * 6, Math.random() * 6, Math.random() * 6)
      q.setFromEuler(e)
      const k = 0.8 + Math.random() * 0.9
      s.set(k, k * 0.85, k)
      m.compose(p, q, s)
      mesh.setMatrixAt(i, m)
      c.set(SAND[Math.floor(Math.random() * SAND.length)])
      c.offsetHSL(0, 0, (Math.random() - 0.5) * 0.06)
      mesh.setColorAt(i, c)
    }
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  }, [L, fill, count])
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]} frustumCulled={false}>
      <icosahedronGeometry args={[0.065, 0]} />
      <meshStandardMaterial flatShading roughness={1} />
    </instancedMesh>
  )
}

function Truck({ idx, tip }: { idx: number; tip: boolean }) {
  const { axles, L, fill } = CFG[idx]
  const bed = useRef<THREE.Group>(null)
  const gate = useRef<THREE.Group>(null)
  const load = useRef<THREE.Group>(null)
  const heap = useRef<THREE.Mesh>(null)
  const parts = useRef<THREE.InstancedMesh>(null)
  const prog = useRef(0)
  const heapS = useRef(0)
  const N = 520
  const heapX = -L / 2 - 1.7

  const data = useMemo(
    () => ({ pos: new Float32Array(N * 3), vel: new Float32Array(N * 3), live: new Uint8Array(N) }),
    [],
  )
  const tmp = useMemo(() => new THREE.Object3D(), [])
  const heapGeo = useMemo(() => {
    const g = new THREE.ConeGeometry(1.5, 1, 30, 9)
    g.translate(0, 0.5, 0)
    const pa = g.attributes.position
    for (let i = 0; i < pa.count; i++) {
      const y = pa.getY(i)
      if (y < 0.97 && y > 0.02) {
        pa.setX(i, pa.getX(i) + (Math.random() - 0.5) * 0.14)
        pa.setZ(i, pa.getZ(i) + (Math.random() - 0.5) * 0.14)
        pa.setY(i, y + (Math.random() - 0.5) * 0.06)
      }
    }
    g.computeVertexNormals()
    return g
  }, [])

  useLayoutEffect(() => {
    const mesh = parts.current
    if (!mesh) return
    tmp.scale.setScalar(0)
    tmp.updateMatrix()
    for (let i = 0; i < N; i++) mesh.setMatrixAt(i, tmp.matrix)
    mesh.instanceMatrix.needsUpdate = true
  }, [tmp])

  useFrame((_, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05)
    prog.current += ((tip ? 1 : 0) - prog.current) * Math.min(1, dt * 1.5)
    const p = prog.current
    if (bed.current) bed.current.rotation.z = p * 0.56
    if (gate.current) gate.current.rotation.z = -clamp(p * 1.7) * 1.05
    const drain = clamp((p - 0.3) / 0.7)
    if (load.current) load.current.scale.x = Math.max(0.04, 1 - 0.95 * drain)
    heapS.current += ((tip && p > 0.55 ? 1 : 0) - heapS.current) * Math.min(1, dt * 0.55)
    const hs = heapS.current
    if (heap.current) {
      heap.current.scale.set(hs * 1.05, hs * 0.95, hs * 1.05)
      heap.current.visible = hs > 0.02
    }
    const emitting = tip && p > 0.5 && drain < 0.97
    const mesh = parts.current
    if (!mesh) return
    for (let i = 0; i < N; i++) {
      const o = i * 3
      if (!data.live[i]) {
        if (emitting && Math.random() < 0.18) {
          data.live[i] = 1
          data.pos[o] = -L / 2 - 0.05
          data.pos[o + 1] = 0.95 + Math.random() * 0.15
          data.pos[o + 2] = (Math.random() - 0.5) * 1.5
          data.vel[o] = -(0.7 + Math.random() * 0.9)
          data.vel[o + 1] = 0.1 + Math.random() * 0.3
          data.vel[o + 2] = (Math.random() - 0.5) * 0.25
        } else {
          continue
        }
      }
      data.vel[o + 1] -= 9.8 * dt
      data.pos[o] += data.vel[o] * dt
      data.pos[o + 1] += data.vel[o + 1] * dt
      data.pos[o + 2] += data.vel[o + 2] * dt
      const r = Math.abs(data.pos[o] - heapX)
      const hh = hs * 0.95 * Math.max(0, 1 - r / (1.5 * hs * 1.05 + 0.001))
      if (data.pos[o + 1] <= Math.max(0.03, hh)) {
        data.live[i] = 0
        tmp.scale.setScalar(0)
      } else {
        tmp.position.set(data.pos[o], data.pos[o + 1], data.pos[o + 2])
        tmp.rotation.set(i, i * 2, 0)
        tmp.scale.setScalar(1)
      }
      tmp.updateMatrix()
      mesh.setMatrixAt(i, tmp.matrix)
    }
    mesh.instanceMatrix.needsUpdate = true
  })

  const cabX = L / 2 + 0.55
  const rear = Array.from({ length: axles - 1 }, (_, i) => -L / 2 + 0.95 + i * 1.15)

  return (
    <group position={[-1, 0, 0]}>
      {/* chassis rails */}
      {[-0.38, 0.38].map((z) => (
        <mesh key={z} position={[0.95, 0.68, z]}>
          <boxGeometry args={[L + 2.7, 0.16, 0.14]} />
          <meshStandardMaterial color={DARK} roughness={0.7} metalness={0.3} />
        </mesh>
      ))}
      <mesh position={[0.95, 0.62, 0]}>
        <boxGeometry args={[L + 2.5, 0.06, 0.8]} />
        <meshStandardMaterial color="#2b2822" roughness={0.8} />
      </mesh>

      {/* tipping body, hinged at the rear */}
      <group ref={bed} position={[-L / 2, 0.82, 0]}>
        <RoundedBox args={[L, 0.1, 1.74]} radius={0.03} position={[L / 2, 0.05, 0]}>
          <Paint color={RED} />
        </RoundedBox>
        {[-1, 1].map((z) => (
          <RoundedBox key={z} args={[L, 0.72, 0.08]} radius={0.03} position={[L / 2, 0.46, z * 0.83]}>
            <Paint color={RED} />
          </RoundedBox>
        ))}
        {Array.from({ length: Math.floor(L / 0.9) }, (_, i) =>
          [-1, 1].map((z) => (
            <mesh key={`${i}${z}`} position={[0.45 + i * 0.9, 0.46, z * 0.88]}>
              <boxGeometry args={[0.06, 0.72, 0.05]} />
              <meshStandardMaterial color="#8f3a1d" roughness={0.6} />
            </mesh>
          )),
        )}
        <RoundedBox args={[0.1, 1.0, 1.74]} radius={0.03} position={[L - 0.05, 0.55, 0]}>
          <Paint color={RED} />
        </RoundedBox>
        <RoundedBox args={[0.9, 0.08, 1.74]} radius={0.03} position={[L + 0.35, 1.02, 0]}>
          <Paint color={RED} />
        </RoundedBox>
        {/* tailgate */}
        <group ref={gate} position={[0, 0.82, 0]}>
          <RoundedBox args={[0.07, 0.74, 1.74]} radius={0.025} position={[0, -0.37, 0]}>
            <Paint color="#9a3f20" />
          </RoundedBox>
        </group>
        {/* sand load, drains toward the tailgate when tipped */}
        <group ref={load} position={[L, 0.1, 0]}>
          <mesh position={[-L / 2, 0.31, 0]}>
            <boxGeometry args={[L - 0.18, 0.62, 1.58]} />
            <meshStandardMaterial color="#b89a63" roughness={1} />
          </mesh>
          <group position={[0, -0.1, 0]}>
            <Mound L={L} fill={fill} />
          </group>
        </group>
      </group>

      {/* falling sand + heap */}
      <instancedMesh ref={parts} args={[undefined, undefined, N]} frustumCulled={false}>
        <icosahedronGeometry args={[0.055, 0]} />
        <meshStandardMaterial color="#d2b57f" flatShading roughness={1} />
      </instancedMesh>
      <mesh ref={heap} geometry={heapGeo} position={[heapX, 0, 0]} visible={false}>
        <meshStandardMaterial color="#c9ad78" flatShading roughness={1} />
      </mesh>

      {/* cab */}
      <RoundedBox args={[1.05, 1.4, 1.86]} radius={0.08} position={[cabX, 1.5, 0]}>
        <Paint color={CREAM} />
      </RoundedBox>
      <mesh position={[cabX + 0.53, 1.78, 0]}>
        <boxGeometry args={[0.02, 0.58, 1.62]} />
        <meshPhysicalMaterial color="#0f0e0b" roughness={0.08} metalness={0.5} clearcoat={1} />
      </mesh>
      {[-1, 1].map((z) => (
        <mesh key={z} position={[cabX + 0.04, 1.8, z * 0.935]}>
          <boxGeometry args={[0.62, 0.5, 0.02]} />
          <meshPhysicalMaterial color="#0f0e0b" roughness={0.08} metalness={0.5} clearcoat={1} />
        </mesh>
      ))}
      <mesh position={[cabX + 0.58, 2.25, 0]}>
        <boxGeometry args={[0.3, 0.08, 1.7]} />
        <meshStandardMaterial color={DARK} roughness={0.6} />
      </mesh>
      {/* bonnet */}
      <RoundedBox args={[1.0, 0.82, 1.64]} radius={0.07} position={[cabX + 1.06, 1.2, 0]}>
        <Paint color={CREAM} />
      </RoundedBox>
      <mesh position={[cabX + 1.57, 1.16, 0]}>
        <boxGeometry args={[0.03, 0.56, 1.34]} />
        <meshStandardMaterial color={DARK} roughness={0.5} metalness={0.4} />
      </mesh>
      {[-0.18, 0, 0.18].map((y) => (
        <mesh key={y} position={[cabX + 1.595, 1.16 + y, 0]}>
          <boxGeometry args={[0.015, 0.05, 1.18]} />
          <meshStandardMaterial color="#b9b3a3" metalness={0.8} roughness={0.35} />
        </mesh>
      ))}
      {[-0.62, 0.62].map((z) => (
        <mesh key={z} position={[cabX + 1.56, 1.0, z]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.11, 0.11, 0.06, 18]} />
          <meshStandardMaterial color="#fff6d2" emissive="#ffe9a8" emissiveIntensity={1.6} />
        </mesh>
      ))}
      <mesh position={[cabX + 1.62, 0.66, 0]}>
        <boxGeometry args={[0.2, 0.2, 1.9]} />
        <meshStandardMaterial color="#2a2822" roughness={0.5} metalness={0.4} />
      </mesh>
      {/* wheels */}
      {rear.map((x) =>
        [-1, 1].map((s) =>
          [0.98, 1.3].map((z) => <Wheel key={`${x}${s}${z}`} x={x} z={s * z} side={s} />),
        ),
      )}
      {[-1, 1].map((s) => (
        <Wheel key={s} x={cabX + 1.05} z={s * 0.98} side={s} />
      ))}
    </group>
  )
}

export default function LorryScene({ idx, active, tip }: { idx: number; active: boolean; tip: boolean }) {
  return (
    <Canvas
      camera={{ position: [10.5, 4.8, 12], fov: 31 }}
      dpr={[1, isMobile() ? 1.25 : 1.5]}
      frameloop={active ? 'always' : 'never'}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.25} />
      <directionalLight position={[6, 9, 5]} intensity={1.6} />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3.2} position={[0, 6, -4]} scale={[14, 5, 1]} color="#fff2dc" />
        <Lightformer form="rect" intensity={2} position={[-7, 2, 4]} rotation-y={Math.PI / 2} scale={[9, 3, 1]} color="#ffd9a0" />
        <Lightformer form="rect" intensity={1.4} position={[7, 1.5, 5]} rotation-y={-Math.PI / 2} scale={[9, 3, 1]} color="#f7f1e3" />
        <Lightformer form="rect" intensity={0.8} position={[0, 1, 8]} scale={[12, 2, 1]} color="#ffffff" />
      </Environment>
      <group key={idx}>
        <Truck idx={idx} tip={tip} />
      </group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.002, 0]}>
        <circleGeometry args={[9, 72]} />
        <meshStandardMaterial color="#2a261f" roughness={1} />
      </mesh>
      {/* Shadow only re-renders for ~4s after a size change or tip toggle, not every frame. */}
      <ContactShadows key={`${idx}-${tip}`} frames={tip ? Infinity : 240} position={[0, 0.005, 0]} opacity={0.7} scale={22} blur={2.6} far={5} resolution={256} color="#000000" />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={!tip}
        autoRotateSpeed={0.7}
        minPolarAngle={0.9}
        maxPolarAngle={1.5}
        target={[-0.6, 1.5, 0]}
      />
    </Canvas>
  )
}
