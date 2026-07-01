import { Check, Minus } from 'lucide-react'
import { formatPrice } from '../utils/format'
import type { Product } from '../types/product'

type ComparisonTableProps = {
  left: Product
  right: Product
}

export const ComparisonTable = ({ left, right }: ComparisonTableProps) => {
  const specLabels = Array.from(new Set([...Object.keys(left.specs), ...Object.keys(right.specs)]))
  const featureLabels = Array.from(new Set([...left.features, ...right.features]))

  return (
    <div className="comparison-table glass-panel">
      <div className="comparison-row comparison-head">
        <span>Параметр</span>
        <strong>{left.name}</strong>
        <strong>{right.name}</strong>
      </div>
      <div className="comparison-row">
        <span>Цена</span>
        <strong>{formatPrice(left.price)}</strong>
        <strong>{formatPrice(right.price)}</strong>
      </div>
      <div className="comparison-row">
        <span>Категория</span>
        <strong>{left.category}</strong>
        <strong>{right.category}</strong>
      </div>
      {specLabels.map((label) => (
        <div className="comparison-row" key={label}>
          <span>{label}</span>
          <strong>{left.specs[label] ?? '—'}</strong>
          <strong>{right.specs[label] ?? '—'}</strong>
        </div>
      ))}
      {featureLabels.map((feature) => (
        <div className="comparison-row feature-compare" key={feature}>
          <span>{feature}</span>
          <strong>{left.features.includes(feature) ? <Check size={18} /> : <Minus size={18} />}</strong>
          <strong>{right.features.includes(feature) ? <Check size={18} /> : <Minus size={18} />}</strong>
        </div>
      ))}
    </div>
  )
}
