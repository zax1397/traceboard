import { useCart } from '../context/CartContext.jsx'
import ProductSwatch from './ProductSwatch.jsx'

export default function CartDrawer() {
  const { items, isOpen, close, setQty, removeItem, subtotal } = useCart()

  if (!isOpen) return null

  return (
    <>
      <div className="overlay" onClick={close} />
      <div className="drawer">
        <div className="drawer-header">
          <h2>Your cart</h2>
          <button className="close-button" onClick={close}>×</button>
        </div>

        <div className="drawer-items">
          {items.length === 0 ? (
            <div className="drawer-empty">Cart's empty — go add some switches.</div>
          ) : (
            items.map((item) => (
              <div className="drawer-item" key={item.id}>
                <ProductSwatch category={item.category} swatch={item.swatch} size="mini" />
                <div className="drawer-item-info">
                  <div className="drawer-item-name">{item.name}</div>
                  <div className="drawer-item-price">${item.price.toFixed(2)} each</div>
                  <div className="qty-row">
                    <button className="qty-btn" onClick={() => setQty(item.id, item.qty - 1)}>−</button>
                    <span className="qty-value">{item.qty}</span>
                    <button className="qty-btn" onClick={() => setQty(item.id, item.qty + 1)}>+</button>
                    <button className="remove-link" onClick={() => removeItem(item.id)}>Remove</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="drawer-footer">
          <div className="subtotal-row">
            <span className="subtotal-label">Subtotal</span>
            <span className="subtotal-value">${subtotal.toFixed(2)}</span>
          </div>
          <button className="checkout-button" disabled={items.length === 0}>
            Checkout
          </button>
        </div>
      </div>
    </>
  )
}
