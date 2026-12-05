import DashboardShell from '../../components/dashboard/DashboardShell.jsx'
import Alert from '../../components/ui/Alert.jsx'
import { useAuth } from '../../context/AuthContext.jsx'

const CARDS = [
  { icon: 'ticket', title: 'Live orders', text: 'Receive paid orders and update their status in real time.', soon: true },
  { icon: 'utensils', title: 'Manage menu', text: 'Add dishes, set prices and mark items unavailable.', soon: true },
  { icon: 'grid', title: 'Today’s summary', text: 'Orders and revenue for your cafe at a glance.', soon: true },
]

export default function OwnerDashboard() {
  const { profile } = useAuth()

  return (
    <DashboardShell subtitle="Manage your cafe’s orders and menu." cards={CARDS}>
      <div className="mt-8">
        {profile?.cafeId ? (
          <p className="text-sm text-slate-400">
            Linked cafe: <span className="font-semibold text-white">{profile.cafeId}</span>
          </p>
        ) : (
          <Alert tone="info">Your account isn’t linked to a cafe yet. Please ask the NCBite admin to assign one.</Alert>
        )}
      </div>
    </DashboardShell>
  )
}
