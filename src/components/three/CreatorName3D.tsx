import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Float, PerspectiveCamera, RoundedBox, Sparkles } from '@react-three/drei'
import { Suspense, useMemo, useRef } from 'react'
import { CanvasTexture, LinearFilter, SRGBColorSpace } from 'three'
import type { Group } from 'three'

const CREATOR_NAME = 'Эльмашад'

const supportsWebGL = () => {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')))
  } catch {
    return false
  }
}

export const CreatorName3D = () => {
  const isWebGLAvailable = useMemo(() => supportsWebGL(), [])

  if (!isWebGLAvailable) {
    return (
      <section className="creator-3d-section glass-panel">
        <div className="creator-3d-copy">
          <span>Автор проекта: {CREATOR_NAME}</span>
          <h2>Дизайн и разработка: {CREATOR_NAME}</h2>
        </div>
      </section>
    )
  }

  return (
    <section className="creator-3d-section glass-panel">
      <div className="creator-3d-copy">
        <span>Автор проекта: {CREATOR_NAME}</span>
        <h2>Дизайн и разработка: {CREATOR_NAME}</h2>
        <p>Имя автора встроено как премиальный 3D-элемент с металлическим блеском, неоном и мягким вращением.</p>
      </div>
      <div className="creator-3d-canvas" aria-label="3D имя автора Эльмашад">
        <Canvas dpr={[1, 1.75]} shadows gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}>
          <Suspense fallback={null}>
            <CreatorNameScene />
          </Suspense>
        </Canvas>
      </div>
    </section>
  )
}

const CreatorNameScene = () => {
  const groupRef = useRef<Group>(null)
  const nameTexture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 1024
    canvas.height = 256
    const context = canvas.getContext('2d')

    if (context) {
      const gradient = context.createLinearGradient(0, 0, canvas.width, 0)
      gradient.addColorStop(0, '#62f7ff')
      gradient.addColorStop(0.5, '#f8fafc')
      gradient.addColorStop(1, '#ff4f9a')
      context.clearRect(0, 0, canvas.width, canvas.height)
      context.font = '900 116px Segoe UI, Arial, sans-serif'
      context.textAlign = 'center'
      context.textBaseline = 'middle'
      context.shadowColor = '#62f7ff'
      context.shadowBlur = 26
      context.fillStyle = gradient
      context.fillText(CREATOR_NAME, canvas.width / 2, canvas.height / 2)
    }

    const texture = new CanvasTexture(canvas)
    texture.colorSpace = SRGBColorSpace
    texture.minFilter = LinearFilter
    texture.magFilter = LinearFilter
    texture.needsUpdate = true
    return texture
  }, [])

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.34
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.05) * 0.05
    }
  })

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0.05, 4.2]} fov={36} />
      <ambientLight intensity={0.65} />
      <directionalLight position={[3, 4, 3]} intensity={2.3} castShadow />
      <pointLight position={[-2.4, 1.4, 2.2]} intensity={2.4} color="#62f7ff" />
      <pointLight position={[2.1, -1, -2]} intensity={1.8} color="#ff4f9a" />
      <Sparkles count={34} scale={4} size={1.5} speed={0.2} color="#b9ff66" />
      <Float speed={1.1} floatIntensity={0.12} rotationIntensity={0.04}>
        <group ref={groupRef} rotation={[0.08, -0.45, 0]}>
          <RoundedBox args={[2.75, 0.78, 0.16]} radius={0.16} smoothness={18} castShadow receiveShadow>
            <meshPhysicalMaterial color="#111827" metalness={0.72} roughness={0.18} clearcoat={1} clearcoatRoughness={0.08} />
          </RoundedBox>
          <RoundedBox args={[2.54, 0.58, 0.04]} radius={0.12} smoothness={14} position={[0, 0, 0.105]}>
            <meshPhysicalMaterial color="#ffffff" transmission={0.16} transparent opacity={0.16} roughness={0.04} clearcoat={1} />
          </RoundedBox>
          <mesh position={[0, 0.01, 0.142]}>
            <planeGeometry args={[2.28, 0.52]} />
            <meshBasicMaterial map={nameTexture} transparent toneMapped={false} />
          </mesh>
        </group>
      </Float>
      <ContactShadows position={[0, -0.82, 0]} opacity={0.42} scale={4} blur={2.4} far={2.6} />
    </>
  )
}
