import DashboardShell from '../../components/dashboard/DashboardShell.jsx'

const CARDS = [
  { icon: 'store', title: 'Browse cafes', text: 'See every campus cafe and what they’re serving today.', href: '/#cafes' },
  { icon: 'bag', title: 'My cart', text: 'Add dishes from a cafe and check out in one go.', soon: true },
  { icon: 'ticket', title: 'My orders', text: 'Track your orders and see your pickup tokens.', soon: true },
]

export default function StudentDashboard() {
  return <DashboardShell subtitle="Hungry? Pick a cafe and order ahead — no queues." cards={CARDS} />
}
