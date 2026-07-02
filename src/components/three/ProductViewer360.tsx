import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Float, Html, PerspectiveCamera, RoundedBox, Sparkles } from '@react-three/drei'
import { RotateCcw, ZoomIn, ZoomOut } from 'lucide-react'
import { Suspense, useMemo, useRef, useState } from 'react'
import type { CSSProperties, MutableRefObject, PointerEvent, WheelEvent } from 'react'
import type { Group } from 'three'
import type { Product, ProductHotspot } from '../../types/product'
import { ProductImageModel } from './ProductImageModel'

type ViewerVariant = 'standard' | 'hero' | 'fullscreen' | 'mini'

type ViewerControls = {
  rotationX: number
  rotationY: number
  velocityX: number
  velocityY: number
  isDragging: boolean
  resumeAutoAt: number
  zoom: number
}

type ProductViewer360Props = {
  product: Product
  variant?: ViewerVariant
  showHotspots?: boolean
  className?: string
}

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)

const supportsWebGL = () => {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')))
  } catch {
    return false
  }
}

export const ProductViewer360 = ({
  product,
  variant = 'standard',
  showHotspots = true,
  className = '',
}: ProductViewer360Props) => {
  const controlsRef = useRef<ViewerControls>({
    rotationX: -0.08,
    rotationY: 0.45,
    velocityX: 0,
    velocityY: 0,
    isDragging: false,
    resumeAutoAt: 0,
    zoom: variant === 'fullscreen' ? 4.3 : variant === 'hero' ? 4.15 : 4.8,
  })
  const pointerRef = useRef({ x: 0, y: 0 })
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null)
  const [zoom, setZoom] = useState(controlsRef.current.zoom)
  const isWebGLAvailable = useMemo(() => supportsWebGL(), [])

  const setViewerZoom = (nextZoom: number) => {
    const clampedZoom = clamp(nextZoom, 3.15, 6.5)
    controlsRef.current.zoom = clampedZoom
    setZoom(clampedZoom)
  }

  const resetView = () => {
    controlsRef.current.rotationX = -0.08
    controlsRef.current.rotationY = 0.45
    controlsRef.current.velocityX = 0
    controlsRef.current.velocityY = 0
    controlsRef.current.resumeAutoAt = 0
    setViewerZoom(variant === 'fullscreen' ? 4.3 : variant === 'hero' ? 4.15 : 4.8)
    setActiveHotspot(null)
  }

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId)
    pointerRef.current = { x: event.clientX, y: event.clientY }
    controlsRef.current.isDragging = true
    controlsRef.current.resumeAutoAt = Number.POSITIVE_INFINITY
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!controlsRef.current.isDragging) {
      return
    }

    const dx = event.clientX - pointerRef.current.x
    const dy = event.clientY - pointerRef.current.y
    pointerRef.current = { x: event.clientX, y: event.clientY }

    controlsRef.current.rotationY += dx * 0.012
    controlsRef.current.rotationX = clamp(controlsRef.current.rotationX + dy * 0.007, -0.62, 0.56)
    controlsRef.current.velocityY = dx * 0.0038
    controlsRef.current.velocityX = dy * 0.0016
  }

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    controlsRef.current.isDragging = false
    controlsRef.current.resumeAutoAt = performance.now() + 2600
  }

  const handleWheel = (event: WheelEvent<HTMLDivElement>) => {
    event.preventDefault()
    setViewerZoom(controlsRef.current.zoom + event.deltaY * 0.002)
  }

  if (!isWebGLAvailable) {
    return (
      <div className={`viewer-shell viewer-${variant} ${className}`}>
        <div className="webgl-fallback">
          {product.imagePath && <img className="viewer-fallback-image" src={product.imagePath} alt={product.name} />}
          <strong>{product.name}</strong>
          <span>WebGL недоступен. Включите аппаратное ускорение, чтобы увидеть 3D-витрину.</span>
        </div>
      </div>
    )
  }

  return (
    <section className={`viewer-shell viewer-${variant} ${className}`} style={{ '--product-accent': product.accent } as CSSProperties}>
      <div
        className="viewer-stage"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onWheel={handleWheel}
      >
        <Canvas dpr={[1, 1.75]} shadows gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }} performance={{ min: 0.5 }}>
          <Suspense fallback={null}>
            <ProductScene
              product={product}
              controlsRef={controlsRef}
              activeHotspot={activeHotspot}
              setActiveHotspot={setActiveHotspot}
              showHotspots={showHotspots && variant !== 'mini'}
              variant={variant}
            />
          </Suspense>
        </Canvas>
      </div>

      {variant !== 'mini' && (
        <>
          <p className="viewer-help">Перетащите продукт, чтобы повернуть его</p>
          <div className="viewer-status">Автовращение</div>
          <div className="viewer-controls" aria-label="Управление 3D-просмотром">
            <button type="button" onClick={() => setViewerZoom(zoom - 0.45)} aria-label="Увеличить" title="Увеличить">
              <ZoomIn size={18} />
            </button>
            <button type="button" onClick={() => setViewerZoom(zoom + 0.45)} aria-label="Уменьшить" title="Уменьшить">
              <ZoomOut size={18} />
            </button>
            <button type="button" onClick={resetView} aria-label="Сбросить вид" title="Сбросить вид">
              <RotateCcw size={18} />
            </button>
          </div>
        </>
      )}
    </section>
  )
}

type ProductSceneProps = {
  product: Product
  controlsRef: MutableRefObject<ViewerControls>
  activeHotspot: string | null
  setActiveHotspot: (id: string | null) => void
  showHotspots: boolean
  variant: ViewerVariant
}

const ProductScene = ({ product, controlsRef, activeHotspot, setActiveHotspot, showHotspots, variant }: ProductSceneProps) => {
  const groupRef = useRef<Group>(null)
  const compactScale = product.imagePath ? (variant === 'mini' ? 0.76 : variant === 'hero' ? 1.04 : 0.95) : variant === 'mini' ? 0.78 : 1

  useFrame((state, delta) => {
    const controls = controlsRef.current
    if (!controls.isDragging) {
      if (performance.now() > controls.resumeAutoAt) {
        controls.rotationY += delta * (variant === 'mini' ? 0.22 : 0.16)
      }
      controls.rotationY += controls.velocityY
      controls.rotationX = clamp(controls.rotationX + controls.velocityX, -0.62, 0.56)
      controls.velocityY *= Math.pow(0.045, delta)
      controls.velocityX *= Math.pow(0.035, delta)
    }

    if (groupRef.current) {
      groupRef.current.rotation.y += (controls.rotationY - groupRef.current.rotation.y) * 0.12
      groupRef.current.rotation.x += (controls.rotationX - groupRef.current.rotation.x) * 0.1
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.2) * 0.045
    }

    state.camera.position.z += (controls.zoom - state.camera.position.z) * Math.min(delta * 5, 0.18)
    state.camera.lookAt(0, 0, 0)
  })

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0.25, controlsRef.current.zoom]} fov={38} />
      <ambientLight intensity={0.72} />
      <directionalLight position={[3.4, 4.6, 4.2]} intensity={2.75} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
      <spotLight position={[-2.2, 3.2, 2.6]} angle={0.5} penumbra={0.55} intensity={2.2} color="#ffffff" castShadow />
      <pointLight position={[-3, 1.8, 2.8]} intensity={3.1} color={product.accent} />
      <pointLight position={[2.6, -1.2, -2.2]} intensity={1.7} color="#b9ff66" />
      <Sparkles count={variant === 'mini' ? 20 : 48} scale={variant === 'fullscreen' ? 5.7 : 4.2} size={1.4} speed={0.25} color={product.accent} />
      <Float speed={1.2} floatIntensity={variant === 'mini' ? 0.12 : 0.24} rotationIntensity={0.06}>
        <group ref={groupRef} scale={compactScale}>
          <ProductModel product={product} />
          {showHotspots &&
            product.hotspots.map((hotspot) => (
              <Hotspot
                key={hotspot.id}
                hotspot={hotspot}
                accent={product.accent}
                isActive={activeHotspot === hotspot.id}
                onClick={() => setActiveHotspot(activeHotspot === hotspot.id ? null : hotspot.id)}
              />
            ))}
        </group>
      </Float>
      <ContactShadows position={[0, -1.52, 0]} opacity={0.48} scale={5} blur={2.8} far={2.8} color="#000000" />
    </>
  )
}

type HotspotProps = {
  hotspot: ProductHotspot
  accent: string
  isActive: boolean
  onClick: () => void
}

const Hotspot = ({ hotspot, accent, isActive, onClick }: HotspotProps) => (
  <Html position={hotspot.position} center distanceFactor={6} zIndexRange={[30, 0]}>
    <button className={`hotspot ${isActive ? 'active' : ''}`} type="button" onClick={onClick} style={{ '--product-accent': accent } as CSSProperties}>
      <span />
    </button>
    {isActive && (
      <div className="hotspot-card">
        <strong>{hotspot.label}</strong>
        <p>{hotspot.text}</p>
      </div>
    )}
  </Html>
)

const ProductModel = ({ product }: { product: Product }) => {
  if (product.imagePath) {
    return <ProductImageModel product={product} />
  }

  switch (product.shape) {
    case 'watch':
      return <WatchModel accent={product.accent} />
    case 'headphones':
      return <HeadphonesModel accent={product.accent} />
    case 'sneaker':
      return <SneakerModel accent={product.accent} />
    case 'camera':
      return <CameraModel accent={product.accent} />
    case 'mouse':
      return <MouseModel accent={product.accent} />
    case 'phone':
      return <ProceduralPhoneModel accent={product.accent} />
  }
}

const ProceduralPhoneModel = ({ accent }: { accent: string }) => (
  <group>
    <RoundedBox args={[1.2, 2.25, 0.16]} radius={0.14} smoothness={16} castShadow receiveShadow>
      <meshPhysicalMaterial color="#10131c" metalness={0.35} roughness={0.28} clearcoat={0.8} clearcoatRoughness={0.15} />
    </RoundedBox>
    <RoundedBox args={[1.05, 2.02, 0.035]} radius={0.1} smoothness={16} position={[0, 0, 0.095]}>
      <meshStandardMaterial color="#070913" emissive={accent} emissiveIntensity={0.14} roughness={0.18} />
    </RoundedBox>
    <mesh position={[0, 0.25, 0.118]}>
      <planeGeometry args={[0.86, 1.16]} />
      <meshBasicMaterial color={accent} transparent opacity={0.18} />
    </mesh>
  </group>
)

const WatchModel = ({ accent }: { accent: string }) => (
  <group>
    <RoundedBox args={[0.42, 1.95, 0.12]} radius={0.16} smoothness={12} position={[0, 0, -0.05]} castShadow>
      <meshStandardMaterial color="#202532" metalness={0.28} roughness={0.42} />
    </RoundedBox>
    <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
      <cylinderGeometry args={[0.62, 0.62, 0.18, 96]} />
      <meshPhysicalMaterial color="#0b0d14" metalness={0.75} roughness={0.18} clearcoat={1} />
    </mesh>
    <mesh position={[0, 0, 0.095]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.5, 0.5, 0.035, 96]} />
      <meshStandardMaterial color="#070913" emissive={accent} emissiveIntensity={0.2} roughness={0.12} />
    </mesh>
  </group>
)

const HeadphonesModel = ({ accent }: { accent: string }) => (
  <group>
    <mesh scale={[1.05, 1.15, 0.22]} position={[0, 0.22, 0]} castShadow>
      <torusGeometry args={[0.72, 0.055, 18, 96, Math.PI]} />
      <meshPhysicalMaterial color="#171b27" metalness={0.42} roughness={0.28} clearcoat={0.7} />
    </mesh>
    {[-0.75, 0.75].map((x) => (
      <group key={x} position={[x, -0.28, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.28, 0.34, 0.28, 56]} />
          <meshPhysicalMaterial color="#111827" metalness={0.35} roughness={0.25} clearcoat={0.8} />
        </mesh>
        <mesh position={[0, 0, 0.16]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.2, 0.22, 0.08, 56]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.26} />
        </mesh>
      </group>
    ))}
  </group>
)

const SneakerModel = ({ accent }: { accent: string }) => (
  <group rotation={[0, -0.35, 0]}>
    <RoundedBox args={[1.75, 0.28, 0.62]} radius={0.18} smoothness={12} position={[0, -0.42, 0]} castShadow>
      <meshPhysicalMaterial color="#f8fafc" roughness={0.36} clearcoat={0.45} />
    </RoundedBox>
    <RoundedBox args={[1.25, 0.48, 0.52]} radius={0.2} smoothness={12} position={[0.12, -0.08, 0.04]} castShadow>
      <meshStandardMaterial color="#172033" roughness={0.45} />
    </RoundedBox>
    <mesh position={[0.17, 0.12, 0.32]} rotation={[0.35, 0, 0]}>
      <boxGeometry args={[0.72, 0.035, 0.035]} />
      <meshBasicMaterial color={accent} />
    </mesh>
  </group>
)

const CameraModel = ({ accent }: { accent: string }) => (
  <group>
    <RoundedBox args={[1.55, 0.9, 0.52]} radius={0.12} smoothness={12} castShadow>
      <meshPhysicalMaterial color="#111827" metalness={0.36} roughness={0.3} clearcoat={0.65} />
    </RoundedBox>
    <mesh position={[0, 0, 0.38]} rotation={[Math.PI / 2, 0, 0]} castShadow>
      <cylinderGeometry args={[0.39, 0.5, 0.46, 96]} />
      <meshPhysicalMaterial color="#05070d" metalness={0.78} roughness={0.16} clearcoat={1} />
    </mesh>
    <mesh position={[0, 0, 0.64]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.28, 0.28, 0.04, 96]} />
      <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.22} />
    </mesh>
  </group>
)

const MouseModel = ({ accent }: { accent: string }) => (
  <group>
    <mesh scale={[0.72, 0.36, 1.12]} position={[0, -0.05, 0]} castShadow>
      <sphereGeometry args={[0.72, 64, 32]} />
      <meshPhysicalMaterial color="#111827" metalness={0.18} roughness={0.28} clearcoat={0.85} />
    </mesh>
    <mesh position={[0, 0.32, 0.32]} rotation={[0.55, 0, 0]}>
      <boxGeometry args={[0.04, 0.42, 0.025]} />
      <meshBasicMaterial color={accent} />
    </mesh>
  </group>
)
