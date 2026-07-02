import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Float, Sparkles, useTexture } from '@react-three/drei'
import { Suspense, useMemo, useRef } from 'react'
import type { Group } from 'three'

const KAI_LOGO_PATH = '/assets/kai-logo.png'

const supportsWebGL = () => {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')))
  } catch {
    return false
  }
}

export const KaiLogoHero3D = () => {
  const isWebGLAvailable = useMemo(() => supportsWebGL(), [])

  if (!isWebGLAvailable) {
    return (
      <div className="hero-kai-logo-fallback glass-panel">
        <img src={KAI_LOGO_PATH} alt="Логотип KAI" />
        <span>Университетская 3D-витрина</span>
      </div>
    )
  }

  return (
    <div className="hero-kai-logo glass-panel" aria-label="3D логотип KAI">
      <Canvas dpr={[1, 1.75]} shadows gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}>
        <Suspense fallback={null}>
          <KaiLogoScene compact />
        </Suspense>
      </Canvas>
    </div>
  )
}

export const KaiLogo3D = () => {
  const isWebGLAvailable = useMemo(() => supportsWebGL(), [])

  if (!isWebGLAvailable) {
    return (
      <section className="kai-logo-section glass-panel">
        <div className="kai-logo-fallback">
          <img src={KAI_LOGO_PATH} alt="Логотип KAI" />
          <div>
            <span>Университетская 3D-витрина</span>
            <strong>Luxe360 x KAI</strong>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="kai-logo-section glass-panel">
      <div className="kai-logo-copy">
        <span>Университетская 3D-витрина</span>
        <h2>Luxe360 x KAI</h2>
        <p>Логотип KAI представлен как крупный 3D-объект с мягким свечением, отражением и стеклянной сценой.</p>
      </div>
      <div className="kai-logo-canvas" aria-label="3D логотип KAI">
        <Canvas dpr={[1, 1.75]} shadows gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}>
          <Suspense fallback={null}>
            <KaiLogoScene />
          </Suspense>
        </Canvas>
      </div>
    </section>
  )
}

const KaiLogoScene = ({ compact = false }: { compact?: boolean }) => {
  const texture = useTexture(KAI_LOGO_PATH)
  const groupRef = useRef<Group>(null)
  const logoScale = compact ? 0.72 : 1.16

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * (compact ? 0.54 : 0.36)
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.1) * (compact ? 0.035 : 0.06)
    }
  })

  return (
    <>
      <ambientLight intensity={0.82} />
      <directionalLight position={[3.2, 4, 3]} intensity={3} castShadow />
      <pointLight position={[-2.4, 1.2, 2.4]} intensity={2.6} color="#62f7ff" />
      <pointLight position={[2.3, -1.2, -1.6]} intensity={1.8} color="#b9ff66" />
      <Sparkles count={compact ? 20 : 44} scale={compact ? 2.4 : 4.2} size={1.6} speed={0.22} color="#62f7ff" />
      <Float speed={1.15} floatIntensity={0.16} rotationIntensity={0.08}>
        <group ref={groupRef} scale={logoScale} rotation={[0.1, -0.42, 0]}>
          <mesh position={[0, 0, -0.06]} castShadow receiveShadow>
            <cylinderGeometry args={[1.06, 1.06, 0.14, 112]} />
            <meshPhysicalMaterial color="#08111d" metalness={0.68} roughness={0.18} clearcoat={1} clearcoatRoughness={0.08} />
          </mesh>
          <mesh position={[0, 0, 0.022]}>
            <circleGeometry args={[0.92, 112]} />
            <meshBasicMaterial map={texture} transparent toneMapped={false} />
          </mesh>
          <mesh position={[0, -1.25, -0.02]} rotation={[-Math.PI / 2.45, 0, 0]} scale={[1, -0.42, 1]}>
            <circleGeometry args={[0.92, 112]} />
            <meshBasicMaterial map={texture} transparent opacity={0.18} toneMapped={false} />
          </mesh>
        </group>
      </Float>
      <ContactShadows position={[0, compact ? -0.86 : -1.34, 0]} opacity={0.45} scale={compact ? 2.8 : 4.5} blur={2.7} far={2.8} />
    </>
  )
}
