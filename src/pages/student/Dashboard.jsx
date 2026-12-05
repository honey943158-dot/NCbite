import DashboardShell from '../../components/dashboard/DashboardShell.jsx'
import { useCart } from '../../context/CartContext.jsx'

export default function StudentDashboard() {
  const { count, openCart } = useCart()

  const cards = [
    { icon: 'store', title: 'Browse cafes', text: 'See every campus cafe and what they’re serving today.', href: '/#cafes' },
    {
      icon: 'bag',
      title: 'My cart',
      text: count > 0 ? 'Review your dishes and adjust quantities.' : 'Add dishes from a cafe and check out in one go.',
      onClick: openCart,
      badge: count > 0 ? count : null,
    },
    { icon: 'ticket', title: 'My orders', text: 'Track your orders and see your pickup tokens.', soon: true },
  ]

  return <DashboardShell subtitle="Hungry? Pick a cafe and order ahead — no queues." cards={cards} />
}
