import { Link, NavLink, Outlet, useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { LayoutDashboard, Layers, LogOut, Home } from "lucide-react"
import logo from "@/assets/lessonlink-logo.svg"
import { useAuth } from "@/hooks/useAuth"

export default function AppLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate("/login", { replace: true })
  }

  const navLinkClass = ({ isActive }) =>
    `inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
      isActive
        ? "bg-primary text-primary-foreground shadow-xs"
        : "text-muted-foreground hover:text-foreground hover:bg-muted"
    }`

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* App Top Navigation Bar */}
      <header className="sticky top-0 z-40 w-full border-b border-border bg-card/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Left Brand */}
          <div className="flex items-center gap-8">
            <Link
              to="/app/dashboard"
              className="flex items-center gap-2.5 font-bold tracking-tight text-lg hover:opacity-90 transition-opacity"
            >
              <img src={logo} alt="LessonLink" className="h-7 shrink-0" />
            </Link>

            {/* Top Navigation Menu */}
            <nav className="flex items-center gap-1.5">
              <NavLink to="/app/dashboard" className={navLinkClass}>
                <LayoutDashboard className="h-4 w-4" />
                <span>Dashboard</span>
              </NavLink>

              <NavLink to="/app/components" className={navLinkClass}>
                <Layers className="h-4 w-4" />
                <span>Components</span>
              </NavLink>
            </nav>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-3">
            <Button asChild variant="ghost" size="sm" className="gap-1.5 text-muted-foreground hover:text-foreground">
              <Link to="/">
                <Home className="h-4 w-4" />
                <span className="hidden sm:inline">Home</span>
              </Link>
            </Button>

            {user && (
              <div className="flex items-center gap-2 pl-3 border-l border-border">
                <div
                  className="h-8 w-8 rounded-full bg-gradient-to-br from-violet-600 to-sky-500 text-white text-sm font-bold flex items-center justify-center"
                  title={user.email}
                >
                  {user.username.charAt(0).toUpperCase()}
                </div>
                <div className="hidden md:block leading-tight">
                  <div className="text-sm font-semibold">{user.username}</div>
                  <div className="text-xs text-muted-foreground capitalize">{user.role}</div>
                </div>
                <Button variant="ghost" size="sm" onClick={handleLogout} className="gap-1.5 text-muted-foreground hover:text-foreground">
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline">Log out</span>
                </Button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content View */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        <Outlet />
      </main>
    </div>
  )
}
