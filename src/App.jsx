import { Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar.jsx'
import ScrollManager from './components/layout/ScrollManager.jsx'
import CartDrawer from './components/cart/CartDrawer.jsx'
import CartToast from './components/cart/CartToast.jsx'
import CartConflictDialog from './components/cart/CartConflictDialog.jsx'
import CafeMenu from './pages/CafeMenu.jsx'
import Footer from './components/layout/Footer.jsx'
import ProtectedRoute from './components/auth/ProtectedRoute.jsx'
import AuthLayout from './components/auth/AuthLayout.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import Login from './pages/auth/Login.jsx'
import Signup from './pages/auth/Signup.jsx'
import DashboardRedirect from './pages/DashboardRedirect.jsx'
import StudentDashboard from './pages/student/Dashboard.jsx'
import OwnerDashboard from './pages/owner/Dashboard.jsx'
import AdminDashboard from './pages/admin/Dashboard.jsx'
import { ROLES } from './utils/roles.js'

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollManager />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cafes/:cafeId" element={<CafeMenu />} />
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          </Route>

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardRedirect />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student"
            element={
              <ProtectedRoute allow={[ROLES.STUDENT]}>
                <StudentDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/owner"
            element={
              <ProtectedRoute allow={[ROLES.OWNER]}>
                <OwnerDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute allow={[ROLES.ADMIN]}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />

      {/* global cart UI, available on every page */}
      <CartDrawer />
      <CartToast />
      <CartConflictDialog />
    </div>
  )
}
