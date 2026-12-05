import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Overlay from '../ui/Overlay.jsx'
import SmartImage from '../ui/SmartImage.jsx'
import DietMark from '../ui/DietMark.jsx'
import Icon from '../ui/Icon.jsx'
import QuantityStepper from '../ui/QuantityStepper.jsx'
import Alert from '../ui/Alert.jsx'
import { useCart } from '../../context/CartContext.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { ROLES } from '../../utils/roles.js'

/** Slide-in cart. Checkout is a placeholder until online payment ships. */
export default function CartDrawer() {
  const { items, count, total, cafeId, cafeName, isOpen, closeCart, setQty, removeItem, clearCart, maxQty } = useCart()
  const { user, profile, role } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [notice, setNotice] = useState(null)

  // reset the checkout notice whenever the drawer opens or the cart changes
  useEffect(() => setNotice(null), [isOpen, count])

  const goTo = (to) => {
    closeCart()
    navigate(to)
  }

  const handleCheckout = () => {
    if (!user || !profile) {
      closeCart()
      navigate('/login', { state: { from: location.pathname + location.hash } })
      return
    }
    if (role !== ROLES.STUDENT) {
      setNotice({ tone: 'info', text: 'Only student accounts can place orders.' })
      return
    }
    setNotice({
      tone: 'info',
      text: 'Your cart is saved. Online payment and order tokens launch in the next update.',
    })
  }

  return (
    <Overlay open={isOpen} onClose={closeCart} variant="drawer" labelledBy="cart-title">
      <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
        <div>
          <h2 id="cart-title" className="text-xl font-bold">
            Your cart
          </h2>
          {cafeName && (
            <button
              type="button"
              onClick={() => goTo(`/cafes/${cafeId}`)}
              className="mt-0.5 inline-flex items-center gap-1 text-sm text-brand-300 transition-colors hover:text-brand-200"
            >
              from {cafeName}
              <Icon name="arrowRight" className="size-3.5" />
            </button>
          )}
        </div>
        <button
          type="button"
          onClick={closeCart}
          className="grid size-10 place-items-center rounded-full text-slate-300 transition-[background-color,scale] duration-200 hover:bg-white/10 hover:text-white active:scale-90"
          aria-label="Close cart"
        >
          <Icon name="close" className="size-5" />
        </button>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
          <span className="grid size-16 place-items-center rounded-2xl bg-brand-400/10 text-brand-400 animate-fade-up">
            <Icon name="bag" className="size-8" />
          </span>
          <p className="mt-5 text-lg font-semibold">Your cart is empty</p>
          <p className="mt-1 text-sm text-slate-400">Pick a cafe and add something tasty.</p>
          <Link
            to="/#cafes"
            onClick={closeCart}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-400 px-5 py-2.5 font-semibold text-ink-950 transition-[background-color,translate,scale] duration-300 ease-smooth hover:bg-brand-300 motion-safe:hover:-translate-y-0.5 active:scale-[0.98]"
          >
            Browse cafes
            <Icon name="arrowRight" className="size-4" />
          </Link>
        </div>
      ) : (
        <>
          <ul className="flex-1 space-y-3 overflow-y-auto px-6 py-5">
            {items.map((item, i) => (
              <li
                key={item.key}
                className="flex gap-3 rounded-2xl border border-white/10 bg-ink-800/60 p-3 motion-safe:animate-fade-up"
                style={{ animationDelay: `${Math.min(i, 6) * 40}ms`, animationFillMode: 'both' }}
                data-cart-item={item.key}
              >
                <SmartImage
                  src={item.image}
                  alt={item.name}
                  fallback={item.emoji}
                  className="size-16 shrink-0 rounded-xl"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start gap-2">
                    <DietMark isVeg={item.isVeg} className="mt-0.5" />
                    <p className="truncate font-semibold">{item.name}</p>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-400">₹{item.price} each</p>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <QuantityStepper
                      size="sm"
                      value={item.qty}
                      max={maxQty}
                      label={item.name}
                      onChange={(n) => setQty(item.key, n)}
                    />
                    <span key={item.qty} className="font-display font-bold text-white animate-fade-in">
                      ₹{item.qty * item.price}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => removeItem(item.key)}
                  className="self-start rounded-full p-1.5 text-slate-500 transition-colors hover:bg-white/5 hover:text-red-400"
                  aria-label={`Remove ${item.name} from cart`}
                >
                  <Icon name="close" className="size-4" />
                </button>
              </li>
            ))}
          </ul>

          <div className="border-t border-white/10 px-6 py-5">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-slate-400">
                <span>
                  Items ({count})
                </span>
                <span>₹{total}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Platform fee</span>
                <span className="text-emerald-400">Free</span>
              </div>
              <div className="flex items-baseline justify-between border-t border-white/10 pt-3">
                <span className="font-semibold text-white">Total</span>
                <span key={total} className="font-display text-2xl font-bold text-brand-400 animate-fade-in" data-cart-total>
                  ₹{total}
                </span>
              </div>
            </div>

            {notice && (
              <div className="mt-4">
                <Alert key={notice.text} tone={notice.tone}>
                  {notice.text}
                </Alert>
              </div>
            )}

            <button
              type="button"
              onClick={handleCheckout}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-brand-400 px-5 py-3.5 font-semibold text-ink-950 transition-[background-color,translate,scale] duration-300 ease-smooth hover:bg-brand-300 motion-safe:hover:-translate-y-0.5 active:scale-[0.98]"
            >
              {user && profile ? 'Proceed to checkout' : 'Log in to checkout'}
              <Icon name="arrowRight" className="size-5" />
            </button>
            <button
              type="button"
              onClick={clearCart}
              className="mt-2 w-full rounded-full py-2 text-sm font-medium text-slate-400 transition-colors hover:text-red-400"
            >
              Clear cart
            </button>
          </div>
        </>
      )}
    </Overlay>
  )
}
