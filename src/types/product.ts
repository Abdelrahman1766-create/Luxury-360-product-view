export type ProductShape = 'phone' | 'watch' | 'headphones' | 'sneaker' | 'camera' | 'mouse'

export type ProductHotspot = {
  id: string
  label: string
  text: string
  position: [number, number, number]
}

export type ProductColor = {
  name: string
  value: string
}

export type Product = {
  id: string
  name: string
  category: string
  price: number
  description: string
  specs: Record<string, string>
  colors: ProductColor[]
  features: string[]
  hotspots: ProductHotspot[]
  accent: string
  shape: ProductShape
  imagePath?: string
}
