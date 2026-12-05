import DashboardShell from '../../components/dashboard/DashboardShell.jsx'

const CARDS = [
  { icon: 'store', title: 'Manage cafes', text: 'Add new cafes, edit details and open or close them.', soon: true },
  { icon: 'users', title: 'Cafe owners', text: 'Promote registered users to cafe owners and assign their cafe.', soon: true },
  { icon: 'grid', title: 'Platform overview', text: 'Orders and activity across every cafe.', soon: true },
]

export default function AdminDashboard() {
  return <DashboardShell subtitle="Manage cafes, owners and the NCBite platform." cards={CARDS} />
}
