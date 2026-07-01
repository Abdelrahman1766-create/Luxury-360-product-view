import type { Product } from '../types/product'

type ProductSpecsProps = {
  product: Product
}

export const ProductSpecs = ({ product }: ProductSpecsProps) => (
  <div className="specs-grid">
    {Object.entries(product.specs).map(([label, value]) => (
      <div className="spec-row" key={label}>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
    ))}
  </div>
)
