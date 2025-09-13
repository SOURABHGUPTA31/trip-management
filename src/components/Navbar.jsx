import { Link, useLocation } from "react-router-dom"
import { MapPin, Plus, LayoutDashboard } from "lucide-react"

export default function Navbar() {
  const location = useLocation()

  const isActive = (path) => {
    return location.pathname === path
  }

  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center space-x-8">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <MapPin className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">Trip Manager</span>
            </Link>
            <div className="hidden md:flex items-center space-x-2">
              <Link to="/">
                <button
                  className={`gap-2 px-3 py-1.5 rounded-md text-sm font-medium flex items-center ${
                    isActive("/") ? "bg-primary text-white" : "hover:bg-muted"
                  }`}
                >
                  <LayoutDashboard className="h-4 w-4" />
                  Dashboard
                </button>
              </Link>
              <Link to="/add">
                <button
                  className={`gap-2 px-3 py-1.5 rounded-md text-sm font-medium flex items-center ${
                    isActive("/add") ? "bg-primary text-white" : "hover:bg-muted"
                  }`}
                >
                  <Plus className="h-4 w-4" />
                  Add Trip
                </button>
              </Link>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="hidden sm:block text-sm text-muted-foreground">
              Manage your travel adventures
            </div>
            <div className="md:hidden">
              <Link to="/add">
                <button className="gap-2 px-3 py-1.5 rounded-md text-sm font-medium flex items-center bg-primary text-white">
                  <Plus className="h-4 w-4" />
                  Add Trip
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
