import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { isMobile } from '../lib/smooth'

const vert = /* glsl */ `
uniform float uTime;
uniform vec2 uMouse;
uniform float uPx;
attribute float aSeed;
attribute float aSize;
varying float vSeed;
varying float vFade;
void main() {
  vec3 p = position;
  float t = uTime * (0.22 + aSeed * 0.34);
  p.y = mod(p.y - t * 1.05 + 5.0, 10.0) - 5.0;
  p.x += sin(t * 1.3 + aSeed * 20.0) * 0.35;
  p.z += cos(t * 0.9 + aSeed * 13.0) * 0.25;
  vec2 d = p.xy - uMouse;
  float f = smoothstep(2.3, 0.0, length(d));
  p.xy += normalize(d + 0.0001) * f * 1.15;
  p.z += f * 0.9;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = aSize * uPx * (15.0 / -mv.z);
  gl_Position = projectionMatrix * mv;
  vSeed = aSeed;
  vFade = smoothstep(-5.0, -3.8, p.y) * smoothstep(5.0, 3.8, p.y);
}
`

const frag = /* glsl */ `
varying float vSeed;
varying float vFade;
void main() {
  vec2 q = gl_PointCoord - 0.5;
  float d = length(q);
  if (d > 0.5) discard;
  vec3 a = vec3(0.91, 0.80, 0.58);
  vec3 b = vec3(0.82, 0.60, 0.30);
  vec3 c = vec3(0.70, 0.36, 0.20);
  vec3 col = mix(a, b, smoothstep(0.2, 0.7, vSeed));
  col = mix(col, c, smoothstep(0.88, 1.0, vSeed));
  float shade = 1.0 - d * 0.85;
  gl_FragColor = vec4(col * shade, vFade * smoothstep(0.5, 0.38, d));
}
`

const tmp = new THREE.Vector2()

function Grains({ count }: { count: number }) {
  const { viewport, gl } = useThree()
  const { geo, uniforms } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const seed = new Float32Array(count)
    const size = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10
      pos[i * 3 + 2] = Math.random() * 8 - 6
      seed[i] = Math.random()
      size[i] = 0.7 + Math.random() * 1.9
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1))
    g.setAttribute('aSize', new THREE.BufferAttribute(size, 1))
    return {
      geo: g,
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(99, 99) },
        uPx: { value: 1 },
      },
    }
  }, [count])

  const mouse = useRef(new THREE.Vector2(99, 99))
  useEffect(() => {
    const move = (e: PointerEvent) => {
      mouse.current.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  useFrame(({ clock }) => {
    uniforms.uTime.value = clock.elapsedTime
    uniforms.uPx.value = gl.getPixelRatio()
    uniforms.uMouse.value.lerp(
      tmp.set((mouse.current.x * viewport.width) / 2, (mouse.current.y * viewport.height) / 2),
      0.12,
    )
  })

  return (
    <points geometry={geo} frustumCulled={false}>
      <shaderMaterial
        vertexShader={vert}
        fragmentShader={frag}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </points>
  )
}

export default function SandField({ active }: { active: boolean }) {
  const count = isMobile() ? 2200 : 5500
  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 50 }}
      dpr={[1, 1.25]}
      frameloop={active ? 'always' : 'never'}
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
    >
      <Grains count={count} />
    </Canvas>
  )
}
