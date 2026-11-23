import { Canvas, useFrame } from "@react-three/fiber"
import { useEffect, useMemo, useRef, useState } from "react"
import * as THREE from "three"
import { useMediaQuery } from "../hooks/useMediaQuery"

const ORIGIN = new THREE.Vector3(0, 0, 0)

const SCENE_NODES = [
  { name: "NETWORK", position: new THREE.Vector3(1.48, 0.78, 0.12) },
  { name: "SECURITY", position: new THREE.Vector3(-1.48, 0.7, 0.1) },
  { name: "COMPUTE", position: new THREE.Vector3(1.05, -1.02, 0.2) },
  { name: "DEPLOY", position: new THREE.Vector3(-1.28, -0.92, -0.05) },
  { name: "IAM", position: new THREE.Vector3(0.02, 1.32, -0.12) },
]

const BLOBS: Array<{
  position: [number, number, number]
  scale: number
  color: string
  emissive: string
}> = [
  { position: [0, 0, 0], scale: 1, color: "#16325f", emissive: "#3b82f6" },
  { position: [0.58, 0.2, 0.1], scale: 0.7, color: "#1e3a8a", emissive: "#60a5fa" },
  { position: [-0.54, 0.16, -0.06], scale: 0.62, color: "#0f3f55", emissive: "#22d3ee" },
  { position: [0.1, -0.4, 0.16], scale: 0.52, color: "#172554", emissive: "#38bdf8" },
  { position: [-0.16, 0.46, -0.1], scale: 0.38, color: "#134e4a", emissive: "#a5f3fc" },
]

function makeGlowTexture() {
  const canvas = document.createElement("canvas")
  canvas.width = 256
  canvas.height = 256
  const context = canvas.getContext("2d")
  if (!context) return null
  const gradient = context.createRadialGradient(128, 128, 0, 128, 128, 128)
  gradient.addColorStop(0, "rgba(125,211,252,0.55)")
  gradient.addColorStop(0.22, "rgba(34,211,238,0.22)")
  gradient.addColorStop(0.5, "rgba(59,130,246,0.08)")
  gradient.addColorStop(1, "rgba(59,130,246,0)")
  context.fillStyle = gradient
  context.fillRect(0, 0, 256, 256)
  const texture = new THREE.CanvasTexture(canvas)
  texture.needsUpdate = true
  return texture
}

function makeLabelTexture(text: string) {
  const canvas = document.createElement("canvas")
  canvas.width = 512
  canvas.height = 128
  const context = canvas.getContext("2d")
  if (!context) return null
  context.clearRect(0, 0, 512, 128)
  context.font = "500 46px 'IBM Plex Mono', ui-monospace, monospace"
  context.fillStyle = "rgba(236,254,255,0.95)"
  context.textAlign = "center"
  context.textBaseline = "middle"
  context.fillText(text, 256, 68)
  const texture = new THREE.CanvasTexture(canvas)
  texture.needsUpdate = true
  return texture
}

function CloudCore({ animate }: { animate: boolean }) {
  const ref = useRef<THREE.Group>(null)
  const glow = useMemo(() => makeGlowTexture(), [])

  useEffect(() => () => glow?.dispose(), [glow])

  useFrame((state, delta) => {
    if (!animate || !ref.current) return
    ref.current.rotation.y += delta * 0.12
    ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.35) * 0.05
  })

  return (
    <group ref={ref}>
      {glow ? (
        <sprite scale={[2.35, 2.35, 1]} position={[0, 0, -0.35]}>
          <spriteMaterial
            map={glow}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            opacity={0.42}
          />
        </sprite>
      ) : null}
      {BLOBS.map((blob) => (
        <mesh key={blob.color + blob.position.join()} position={blob.position} scale={blob.scale}>
          <sphereGeometry args={[0.78, 40, 40]} />
          <meshStandardMaterial
            color={blob.color}
            emissive={blob.emissive}
            emissiveIntensity={0.28}
            roughness={0.42}
            metalness={0.22}
          />
        </mesh>
      ))}
      <mesh>
        <icosahedronGeometry args={[1.22, 1]} />
        <meshBasicMaterial color="#67e8f9" wireframe transparent opacity={0.28} />
      </mesh>
    </group>
  )
}

function OrbitRing({ animate }: { animate: boolean }) {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((_, delta) => {
    if (!animate || !ref.current) return
    ref.current.rotation.z += delta * 0.15
  })
  return (
    <mesh ref={ref} rotation={[Math.PI / 2.35, 0.25, 0]}>
      <torusGeometry args={[2.02, 0.007, 12, 140]} />
      <meshBasicMaterial color="#22d3ee" transparent opacity={0.45} />
    </mesh>
  )
}

function Dust({ animate }: { animate: boolean }) {
  const ref = useRef<THREE.Points>(null)
  const geometry = useMemo(() => {
    const positions = new Float32Array(72 * 3)
    for (let index = 0; index < 72; index += 1) {
      const radius = 1.7 + Math.random() * 2.2
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      positions[index * 3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[index * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.72
      positions[index * 3 + 2] = radius * Math.cos(phi)
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3))
    return geo
  }, [])

  useEffect(() => () => geometry.dispose(), [geometry])

  useFrame((_, delta) => {
    if (!animate || !ref.current) return
    ref.current.rotation.y += delta * 0.03
  })

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial color="#bae6fd" size={0.028} transparent opacity={0.75} sizeAttenuation />
    </points>
  )
}

function Connections() {
  const lines = useMemo(
    () =>
      SCENE_NODES.map((node) => {
        const geometry = new THREE.BufferGeometry().setFromPoints([ORIGIN, node.position])
        const material = new THREE.LineBasicMaterial({
          color: "#7dd3fc",
          transparent: true,
          opacity: 0.7,
        })
        return new THREE.Line(geometry, material)
      }),
    [],
  )

  useEffect(
    () => () => {
      lines.forEach((line) => {
        line.geometry.dispose()
        const material = line.material
        if (!Array.isArray(material)) material.dispose()
      })
    },
    [lines],
  )

  return (
    <>
      {lines.map((line, index) => (
        <primitive key={SCENE_NODES[index].name} object={line} />
      ))}
    </>
  )
}

function Packet({
  start,
  end,
  offset,
  speed,
}: {
  start: THREE.Vector3
  end: THREE.Vector3
  offset: number
  speed: number
}) {
  const ref = useRef<THREE.Mesh>(null)
  const mid = useMemo(() => {
    const point = start.clone().add(end).multiplyScalar(0.5)
    point.y += 0.32
    return point
  }, [end, start])
  const ab = useMemo(() => new THREE.Vector3(), [])
  const bc = useMemo(() => new THREE.Vector3(), [])
  const out = useMemo(() => new THREE.Vector3(), [])

  useFrame((state) => {
    const mesh = ref.current
    if (!mesh) return
    const progress = (state.clock.elapsedTime * speed + offset) % 1
    ab.copy(start).lerp(mid, progress)
    bc.copy(mid).lerp(end, progress)
    mesh.position.copy(out.copy(ab).lerp(bc, progress))
  })

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.045, 12, 12]} />
      <meshBasicMaterial color="#22d3ee" />
    </mesh>
  )
}

function Label({ text, position }: { text: string; position: THREE.Vector3 }) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let active = true
    const finish = () => {
      if (active) setReady(true)
    }
    if (document.fonts?.ready) {
      document.fonts.ready.then(finish).catch(finish)
    } else {
      finish()
    }
    return () => {
      active = false
    }
  }, [])

  const texture = useMemo(() => makeLabelTexture(text), [ready, text])
  useEffect(() => () => texture?.dispose(), [texture])
  if (!texture) return null

  return (
    <sprite position={position} scale={[1.32, 0.33, 1]}>
      <spriteMaterial map={texture} transparent depthWrite={false} />
    </sprite>
  )
}

function Servers({ animate }: { animate: boolean }) {
  const ref = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (!animate || !ref.current) return
    ref.current.position.y = -0.15 + Math.sin(state.clock.elapsedTime * 0.9) * 0.06
  })

  return (
    <group ref={ref} position={[1.62, -0.15, 0.55]}>
      {[0, 1, 2].map((index) => (
        <group key={index} position={[0, index * 0.28 - 0.28, 0]}>
          <mesh>
            <boxGeometry args={[0.46, 0.16, 0.22]} />
            <meshStandardMaterial
              color="#0b1224"
              emissive="#2563eb"
              emissiveIntensity={0.45}
              metalness={0.55}
              roughness={0.35}
            />
          </mesh>
          <mesh position={[0.15, 0, 0.12]}>
            <sphereGeometry args={[0.025, 10, 10]} />
            <meshBasicMaterial color="#22d3ee" />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function Infrastructure({ animate }: { animate: boolean }) {
  const root = useRef<THREE.Group>(null)
  const intro = useRef(animate ? 0 : 1)

  useFrame((state, delta) => {
    const group = root.current
    if (!group) return
    if (!animate) {
      group.rotation.set(0, 0, 0)
      group.scale.setScalar(1)
      group.position.y = 0
      return
    }
    intro.current = Math.min(1, intro.current + delta / 1.35)
    const eased = 1 - (1 - intro.current) ** 3
    const parallaxX = state.pointer.x * 0.38
    const parallaxY = state.pointer.y * 0.2
    const drift = Math.sin(state.clock.elapsedTime * 0.18) * 0.08
    group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, parallaxX + drift, 0.05)
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, -parallaxY, 0.05)
    group.scale.setScalar(0.84 + eased * 0.16)
    group.position.y = (1 - eased) * -0.3
  })

  return (
    <group ref={root}>
      <Dust animate={animate} />
      <OrbitRing animate={animate} />
      <CloudCore animate={animate} />
      <Connections />
      {animate
        ? SCENE_NODES.map((node, index) => (
            <Packet
              key={node.name}
              start={ORIGIN}
              end={node.position}
              offset={index * 0.18}
              speed={0.22 + (index % 3) * 0.04}
            />
          ))
        : null}
      {SCENE_NODES.map((node) => (
        <group key={node.name} position={node.position}>
          <mesh>
            <sphereGeometry args={[0.11, 24, 24]} />
            <meshStandardMaterial
              color="#082f49"
              emissive="#22d3ee"
              emissiveIntensity={0.9}
              roughness={0.25}
              metalness={0.2}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.2, 0.006, 10, 40]} />
            <meshBasicMaterial color="#67e8f9" transparent opacity={0.75} />
          </mesh>
          <Label
            text={node.name}
            position={new THREE.Vector3(0, 0.38, 0)}
          />
        </group>
      ))}
      <Servers animate={animate} />
    </group>
  )
}

export default function CloudScene() {
  const hostRef = useRef<HTMLDivElement>(null)
  const reduce = useMediaQuery("(prefers-reduced-motion: reduce)")
  const [visible, setVisible] = useState(true)
  const [pageVisible, setPageVisible] = useState(true)
  const animate = visible && pageVisible && !reduce

  useEffect(() => {
    const element = hostRef.current
    if (!element) return
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.08 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onChange = () => setPageVisible(document.visibilityState === "visible")
    document.addEventListener("visibilitychange", onChange)
    return () => document.removeEventListener("visibilitychange", onChange)
  }, [])

  return (
    <div ref={hostRef} className="absolute inset-0">
      <Canvas
        className="h-full w-full"
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.2, 8.1], fov: 36 }}
        frameloop={animate ? "always" : "demand"}
        gl={{ alpha: true, antialias: true, powerPreference: "default" }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0)
          gl.toneMapping = THREE.ACESFilmicToneMapping
          gl.toneMappingExposure = 0.92
        }}
      >
        <ambientLight intensity={0.35} />
        <hemisphereLight args={["#bfdbfe", "#020617", 0.28]} />
        <directionalLight position={[3, 4, 4]} intensity={0.85} color="#f8fafc" />
        <pointLight position={[3.2, 1.6, 3]} intensity={8} color="#60a5fa" distance={16} />
        <pointLight position={[-3.2, -1.2, 2.4]} intensity={5} color="#22d3ee" distance={14} />
        <Infrastructure animate={animate} />
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_46%,rgba(5,8,22,0.92)_78%)]" />
    </div>
  )
}
