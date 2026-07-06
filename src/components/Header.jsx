import { useCart } from '../context/CartContext.jsx'

export default function Header() {
  const { count, open } = useCart()

  return (
    <header className="header">
      <div className="logo">
        <span className="logo-mark" />
        traceboard
        <span className="tagline">// keycaps &amp; switches</span>
      </div>
      <button className="cart-button" onClick={open}>
        Cart
        {count > 0 && <span className="cart-badge">{count}</span>}
      </button>
    </header>
  )
}
