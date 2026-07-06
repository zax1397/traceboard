import ProductSwatch from './ProductSwatch.jsx'
import { useCart } from '../context/CartContext.jsx'

export default function ProductCard({ product }) {
  const { addItem } = useCart()

  return (
    <div className="card">
      <div className="card-swatch-wrap">
        <ProductSwatch category={product.category} swatch={product.swatch} />
      </div>
      <div className="card-info">
        <div className="card-category">{product.category}</div>
        <div className="card-name">{product.name}</div>
        <div className="card-spec">{product.spec}</div>
      </div>
      <div className="card-footer">
        <span className="card-price">${product.price.toFixed(2)}</span>
        <button className="add-button" onClick={() => addItem(product)}>
          Add
        </button>
      </div>
    </div>
  )
}
