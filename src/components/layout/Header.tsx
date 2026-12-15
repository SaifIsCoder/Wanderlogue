import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { m, AnimatePresence } from "framer-motion";
import { Menu, X, Bell, User, ChevronDown, Compass, BookOpen, Map, LogOut } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const isDashboard = location.pathname.startsWith("/dashboard");
  const isAdmin = import.meta.env.DEV && location.pathname.startsWith("/admin");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setProfileOpen(false);
  }, [location]);

  if (isDashboard || isAdmin) return null;

  const navLinks = [
    { href: "/explore", label: "Explore", icon: Compass },
    { href: "/destinations", label: "Destinations", icon: Map },
    { href: "/about", label: "About", icon: BookOpen },
  ];

  const isTransparent = location.pathname === "/" && !scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isTransparent
          ? "bg-transparent"
          : "bg-white/95 backdrop-blur-md shadow-sm border-b border-sand"
      }`}
    >
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-forest to-forest-light flex items-center justify-center">
            <Compass className="w-4 h-4 text-sand" />
          </div>
          <span
            className={`font-display text-xl font-bold ${
              isTransparent ? "text-white" : "text-forest"
            }`}
          >
            Wanderlogue
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={`font-body text-sm font-medium transition-colors hover:text-coral ${
                isTransparent
                  ? "text-white/90 hover:text-white"
                  : location.pathname === link.href
                  ? "text-forest font-semibold"
                  : "text-foreground/70"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <Link
                to="/dashboard/notifications"
                className={`p-2 rounded-full transition-colors ${
                  isTransparent ? "text-white hover:bg-white/10" : "text-foreground/70 hover:bg-muted"
                }`}
              >
                <Bell className="w-4 h-4" />
              </Link>
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2"
                >
                  <img
                    src={user?.avatar}
                    alt={user?.name}
                    className="w-8 h-8 rounded-full object-cover border-2 border-sand"
                  />
                  <ChevronDown
                    className={`w-3 h-3 transition-transform ${profileOpen ? "rotate-180" : ""} ${
                      isTransparent ? "text-white" : "text-foreground/60"
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {profileOpen && (
                    <m.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-card-hover border border-sand/50 overflow-hidden"
                    >
                      <div className="px-4 py-3 border-b border-sand/30">
                        <p className="font-semibold text-forest text-sm">{user?.name}</p>
                        <p className="text-xs text-muted-foreground">@{user?.username}</p>
                      </div>
                      <div className="py-1">
                        <Link to="/dashboard" className="flex items-center gap-2 px-4 py-2 text-sm text-foreground hover:bg-sand-light transition-colors">
                          <User className="w-4 h-4" /> Dashboard
                        </Link>
                        <Link to="/dashboard/settings" className="flex items-center gap-2 px-4 py-2 text-sm text-foreground hover:bg-sand-light transition-colors">
                          <User className="w-4 h-4" /> My Profile
                        </Link>
                        <button
                          onClick={() => { logout(); navigate("/"); }}
                          className="flex items-center gap-2 w-full px-4 py-2 text-sm text-coral hover:bg-coral/5 transition-colors"
                        >
                          <LogOut className="w-4 h-4" /> Sign Out
                        </button>
                      </div>
                    </m.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className={`text-sm font-medium transition-colors ${
                  isTransparent ? "text-white hover:text-sand" : "text-forest hover:text-forest-light"
                }`}
              >
                My profile
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 bg-coral text-white rounded-full text-sm font-semibold hover:bg-coral-dark transition-colors shadow-coral"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`md:hidden p-2 rounded-lg ${isTransparent ? "text-white" : "text-forest"}`}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <m.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-sand/30 shadow-lg"
          >
            <div className="container mx-auto px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-sand-light text-foreground font-medium transition-colors"
                >
                  <link.icon className="w-4 h-4 text-forest" />
                  {link.label}
                </Link>
              ))}
              <div className="pt-3 border-t border-sand/30 space-y-2">
                {isAuthenticated ? (
                  <>
                    <Link to="/dashboard" className="block px-3 py-3 rounded-lg hover:bg-sand-light text-forest font-medium">Dashboard</Link>
                    <button onClick={() => { logout(); navigate("/"); }} className="block w-full text-left px-3 py-3 rounded-lg text-coral font-medium">Sign Out</button>
                  </>
                ) : (
                  <>
                    <Link to="/login" className="block px-3 py-3 rounded-lg hover:bg-sand-light text-forest font-medium">My profile</Link>
                    <Link to="/register" className="block px-3 py-3 rounded-xl bg-coral text-white font-semibold text-center">Get Started</Link>
                  </>
                )}
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
