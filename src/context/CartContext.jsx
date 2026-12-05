import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'

const CartContext = createContext(null)
const STORAGE_KEY = 'ncbite-cart-v1'
const MAX_QTY = 20

// Only the fields needed to show the cart are stored.
const toCartItem = (dish, qty) => ({
  key: dish.key,
  id: dish.id,
  cafeId: dish.cafeId,
  cafeName: dish.cafeName,
  name: dish.name,
  price: dish.price,
  isVeg: dish.isVeg,
  image: dish.image ?? null,
  emoji: dish.emoji,
  qty,
})

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved?.items) ? saved.items : []
  } catch {
    return []
  }
}

/**
 * Cart for a single cafe (one order = one cafe).
 * Persists in localStorage so it survives navigation and reloads.
 */
export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart)
  const [isOpen, setIsOpen] = useState(false)
  const [conflict, setConflict] = useState(null) // { dish, qty } when adding from another cafe
  const [toast, setToast] = useState(null) // { id, name, qty }
  const toastTimer = useRef(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ items }))
    } catch {
      /* storage unavailable (private mode) — cart still works in memory */
    }
  }, [items])

  useEffect(() => () => clearTimeout(toastTimer.current), [])

  const showToast = useCallback((dish, qty) => {
    clearTimeout(toastTimer.current)
    setToast({ id: Date.now(), name: dish.name, qty })
    toastTimer.current = setTimeout(() => setToast(null), 2600)
  }, [])

  const putItem = useCallback((prev, dish, qty) => {
    const existing = prev.find((i) => i.key === dish.key)
    if (existing) {
      return prev.map((i) => (i.key === dish.key ? { ...i, qty: Math.min(MAX_QTY, i.qty + qty) } : i))
    }
    return [...prev, toCartItem(dish, Math.min(MAX_QTY, qty))]
  }, [])

  /** Returns 'added' or 'conflict' (cart holds another cafe's items). */
  const addItem = useCallback(
    (dish, qty = 1) => {
      const otherCafe = items.length > 0 && items[0].cafeId !== dish.cafeId
      if (otherCafe) {
        setConflict({ dish, qty })
        return 'conflict'
      }
      setItems((prev) => putItem(prev, dish, qty))
      showToast(dish, qty)
      return 'added'
    },
    [items, putItem, showToast],
  )

  /** Resolve a cafe conflict: replace the cart with the new dish, or keep the current cart. */
  const resolveConflict = useCallback(
    (replace) => {
      if (replace && conflict) {
        setItems([toCartItem(conflict.dish, conflict.qty)])
        showToast(conflict.dish, conflict.qty)
      }
      setConflict(null)
    },
    [conflict, showToast],
  )

  const setQty = useCallback((key, qty) => {
    setItems((prev) =>
      qty <= 0
        ? prev.filter((i) => i.key !== key)
        : prev.map((i) => (i.key === key ? { ...i, qty: Math.min(MAX_QTY, qty) } : i)),
    )
  }, [])

  const removeItem = useCallback((key) => setItems((prev) => prev.filter((i) => i.key !== key)), [])
  const clearCart = useCallback(() => setItems([]), [])
  const openCart = useCallback(() => setIsOpen(true), [])
  const closeCart = useCallback(() => setIsOpen(false), [])
  const dismissToast = useCallback(() => setToast(null), [])

  const value = useMemo(() => {
    const count = items.reduce((sum, i) => sum + i.qty, 0)
    const total = items.reduce((sum, i) => sum + i.qty * i.price, 0)
    return {
      items,
      count,
      total,
      cafeId: items[0]?.cafeId ?? null,
      cafeName: items[0]?.cafeName ?? null,
      qtyOf: (key) => items.find((i) => i.key === key)?.qty ?? 0,
      isOpen,
      conflict,
      toast,
      maxQty: MAX_QTY,
      addItem,
      resolveConflict,
      setQty,
      removeItem,
      clearCart,
      openCart,
      closeCart,
      dismissToast,
    }
  }, [items, isOpen, conflict, toast, addItem, resolveConflict, setQty, removeItem, clearCart, openCart, closeCart, dismissToast])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>')
  return ctx
}
