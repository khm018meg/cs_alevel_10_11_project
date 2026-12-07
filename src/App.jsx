import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import AuthProvider from "@/context/AuthProvider"
import ProtectedRoute from "@/components/auth/ProtectedRoute"
import PublicLayout from "@/layouts/PublicLayout"
import AppLayout from "@/layouts/AppLayout"
import LandingPage from "@/pages/LandingPage"
import LoginPage from "@/pages/LoginPage"
import LessonReportPage from "@/pages/LessonReportPage"
import DashboardPage from "@/pages/DashboardPage"
import ComponentsPage from "@/pages/ComponentsPage"

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public Marketing / Landing Layout */}
          <Route path="/" element={<PublicLayout />}>
            <Route index element={<LandingPage />} />
          </Route>

          {/* Login & sign-up (one page, two modes) */}
          <Route path="/login" element={<LoginPage mode="login" />} />
          <Route path="/signup" element={<LoginPage mode="signup" />} />

          {/* Application Dashboard Layout: only for logged-in users */}
          <Route element={<ProtectedRoute />}>
            {/* Printable one-lesson report (full page, no header, so it prints cleanly) */}
            <Route path="/lessons/:id/report" element={<LessonReportPage />} />

            <Route path="/app" element={<AppLayout />}>
              <Route index element={<Navigate to="/app/dashboard" replace />} />
              <Route path="dashboard" element={<DashboardPage />} />
              <Route path="components" element={<ComponentsPage />} />
            </Route>
          </Route>

          {/* Fallback redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
