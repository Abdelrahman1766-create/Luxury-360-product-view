import { RoundedBox, useTexture } from '@react-three/drei'
import { useMemo } from 'react'
import { BufferAttribute, CanvasTexture, ClampToEdgeWrapping, LinearFilter, Shape, ShapeGeometry, SRGBColorSpace } from 'three'
import type { Texture } from 'three'
import type { Product } from '../../types/product'

type ProductImageModelProps = {
  product: Product
}

const PHONE_WIDTH = 1.12
const PHONE_HEIGHT = 2.36

export const ProductImageModel = ({ product }: ProductImageModelProps) => {
  const sourceTexture = useTexture(product.imagePath ?? '/assets/iphone-17-pro-max.jpg')
  const phoneTexture = usePhoneCropTexture(sourceTexture)
  const roundedPanel = useRoundedPanelGeometry(PHONE_WIDTH, PHONE_HEIGHT, 0.16)
  const glassPanel = useRoundedPanelGeometry(PHONE_WIDTH * 0.96, PHONE_HEIGHT * 0.96, 0.14)

  return (
    <group>
      <RoundedBox args={[1.18, 2.42, 0.13]} radius={0.18} smoothness={22} castShadow receiveShadow>
        <meshPhysicalMaterial color="#c46f2e" metalness={0.62} roughness={0.28} clearcoat={0.85} clearcoatRoughness={0.12} />
      </RoundedBox>

      <RoundedBox args={[1.12, 2.36, 0.105]} radius={0.17} smoothness={22} position={[0, 0, 0.016]} castShadow receiveShadow>
        <meshPhysicalMaterial color="#dc8740" metalness={0.42} roughness={0.34} clearcoat={0.9} clearcoatRoughness={0.16} />
      </RoundedBox>

      <mesh geometry={roundedPanel} position={[0, 0, 0.082]}>
        <meshBasicMaterial map={phoneTexture} toneMapped={false} />
      </mesh>

      <mesh geometry={glassPanel} position={[0, 0.01, 0.091]}>
        <meshPhysicalMaterial
          color="#ffffff"
          roughness={0.02}
          transmission={0.16}
          transparent
          opacity={0.18}
          clearcoat={1}
          clearcoatRoughness={0.03}
        />
      </mesh>

      <mesh position={[-0.36, 0.84, 0.112]} rotation={[0, 0, -0.2]}>
        <planeGeometry args={[0.36, 0.025]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.34} />
      </mesh>

      <mesh position={[0.38, -0.2, 0.114]} rotation={[0, 0, -0.2]}>
        <planeGeometry args={[0.2, 0.018]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.22} />
      </mesh>

      <mesh position={[0, -1.58, 0.08]} rotation={[-Math.PI / 2.65, 0, 0]} scale={[1, -0.34, 1]}>
        <planeGeometry args={[PHONE_WIDTH, PHONE_HEIGHT]} />
        <meshBasicMaterial map={phoneTexture} transparent opacity={0.13} toneMapped={false} />
      </mesh>

      <mesh position={[0, -1.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.18, 96]} />
        <meshBasicMaterial color={product.accent} transparent opacity={0.075} />
      </mesh>
    </group>
  )
}

const usePhoneCropTexture = (sourceTexture: Texture) =>
  useMemo(() => {
    const image = sourceTexture.image as HTMLImageElement | ImageBitmap
    const canvas = document.createElement('canvas')
    canvas.width = 720
    canvas.height = 1520

    const context = canvas.getContext('2d')
    if (context) {
      context.clearRect(0, 0, canvas.width, canvas.height)
      context.imageSmoothingEnabled = true
      context.imageSmoothingQuality = 'high'
      context.drawImage(image, 735, 38, 455, 960, 0, 0, canvas.width, canvas.height)
    }

    const texture = new CanvasTexture(canvas)
    texture.colorSpace = SRGBColorSpace
    texture.wrapS = ClampToEdgeWrapping
    texture.wrapT = ClampToEdgeWrapping
    texture.minFilter = LinearFilter
    texture.magFilter = LinearFilter
    texture.needsUpdate = true
    return texture
  }, [sourceTexture])

const useRoundedPanelGeometry = (width: number, height: number, radius: number) =>
  useMemo(() => {
    const x = -width / 2
    const y = -height / 2
    const shape = new Shape()

    shape.moveTo(x + radius, y)
    shape.lineTo(x + width - radius, y)
    shape.quadraticCurveTo(x + width, y, x + width, y + radius)
    shape.lineTo(x + width, y + height - radius)
    shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height)
    shape.lineTo(x + radius, y + height)
    shape.quadraticCurveTo(x, y + height, x, y + height - radius)
    shape.lineTo(x, y + radius)
    shape.quadraticCurveTo(x, y, x + radius, y)

    const geometry = new ShapeGeometry(shape, 24)
    const positions = geometry.getAttribute('position')
    const uv = new Float32Array(positions.count * 2)

    for (let index = 0; index < positions.count; index += 1) {
      uv[index * 2] = (positions.getX(index) + width / 2) / width
      uv[index * 2 + 1] = (positions.getY(index) + height / 2) / height
    }

    geometry.setAttribute('uv', new BufferAttribute(uv, 2))
    geometry.computeVertexNormals()
    return geometry
  }, [height, radius, width])
