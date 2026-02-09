import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Shield, Sparkles, LayoutDashboard, LogOut } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const location = useLocation();
  const { isAuthenticated, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = isAuthenticated
    ? [
      { path: "/dashboard", label: "My Wallet" },
      { path: "/services", label: "Services" },
      { path: "/contact", label: "Support" },
    ]
    : [
      { path: "/", label: "Home" },
      { path: "/services", label: "Services" },
      { path: "/pricing", label: "Pricing" },
      { path: "/about", label: "About" },
      { path: "/contact", label: "Contact" },
    ];

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
          ? "bg-white/90 backdrop-blur-xl shadow-lg py-3"
          : "bg-white/60 backdrop-blur-sm py-4 md:py-5"
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to={isAuthenticated ? "/dashboard" : "/"} className="flex items-center gap-2 group relative">
              <motion.div
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6, ease: "backOut" }}
                className="relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-xl blur-md opacity-50 group-hover:opacity-100 transition-opacity" />
                <div className="relative w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center shadow-lg">
                  <Shield className="w-5 h-5 text-white" />
                </div>
              </motion.div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-foreground tracking-tight">
                  PolicyHub
                </span>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="h-0.5 bg-gradient-to-r from-primary to-accent rounded-full"
                />
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onMouseEnter={() => setHoveredLink(link.path)}
                  onMouseLeave={() => setHoveredLink(null)}
                  className="relative px-4 py-2"
                >
                  <motion.span
                    className={`relative z-10 text-sm font-medium transition-colors ${location.pathname === link.path
                      ? "text-primary"
                      : "text-foreground/70 hover:text-foreground"
                      }`}
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2 }}
                  >
                    {link.label}
                  </motion.span>

                  {/* Active indicator */}
                  {location.pathname === link.path && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute inset-0 bg-primary/10 rounded-lg"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}

                  {/* Hover underline */}
                  <motion.div
                    className="absolute -bottom-0.5 left-4 right-4 h-0.5 bg-gradient-to-r from-primary to-accent rounded-full"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: hoveredLink === link.path ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </Link>
              ))}
            </nav>

            {/* Desktop Auth Buttons */}
            <div className="hidden md:flex items-center gap-3">
              {isAuthenticated ? (
                <>
                  <Link to="/dashboard">
                    <motion.button
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-5 py-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors flex items-center gap-2"
                    >
                      <LayoutDashboard className="w-4 h-4" />
                      Dashboard
                    </motion.button>
                  </Link>
                  <motion.button
                    onClick={logout}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-5 py-2 text-sm font-medium text-red-600 hover:text-red-700 transition-colors flex items-center gap-2 bg-red-50 hover:bg-red-100 rounded-full"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </motion.button>
                </>
              ) : (
                <>
                  <Link to="/signin">
                    <motion.button
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="px-5 py-2 text-sm font-medium text-foreground/80 hover:text-foreground transition-colors relative group"
                    >
                      Sign In
                      <motion.div
                        className="absolute inset-0 border-2 border-border rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        whileHover={{ scale: 1.05 }}
                      />
                    </motion.button>
                  </Link>
                  <Link to="/signup">
                    <motion.button
                      whileHover={{
                        scale: 1.05,
                        y: -2,
                        boxShadow: "0 12px 40px rgba(4, 120, 87, 0.4)"
                      }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="relative px-6 py-2.5 bg-gradient-to-r from-primary to-accent text-white text-sm font-medium rounded-full shadow-lg overflow-hidden group"
                    >
                      <motion.div
                        className="absolute inset-0 bg-white/20"
                        initial={{ x: "-100%", skewX: -20 }}
                        whileHover={{ x: "100%" }}
                        transition={{ duration: 0.6 }}
                      />
                      <span className="relative flex items-center gap-2">
                        Sign Up
                        <Sparkles className="w-4 h-4" />
                      </span>
                    </motion.button>
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.9, rotate: 90 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-foreground relative group"
            >
              <motion.div
                className="absolute inset-0 bg-primary/10 rounded-lg"
                initial={{ scale: 0 }}
                whileHover={{ scale: 1 }}
                transition={{ duration: 0.2 }}
              />
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 relative z-10" />
              ) : (
                <Menu className="w-6 h-6 relative z-10" />
              )}
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Menu */}
            <motion.div
              initial={{ opacity: 0, x: "100%", scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: "100%", scale: 0.9 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-white/95 backdrop-blur-xl md:hidden shadow-2xl"
            >
              <div className="pt-24 px-6 pb-6 h-full flex flex-col">
                {/* Decorative element */}
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.2, duration: 0.6, ease: "backOut" }}
                  className="absolute top-24 right-6 w-32 h-32 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl"
                />

                <nav className="flex flex-col gap-2 flex-1 relative z-10">
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.1 + index * 0.08,
                        duration: 0.4,
                        ease: [0.22, 1, 0.36, 1]
                      }}
                    >
                      <Link
                        to={link.path}
                        className="block py-4 px-5 text-2xl font-bold text-foreground hover:bg-gradient-to-r hover:from-primary/10 hover:to-accent/10 rounded-2xl transition-all group relative overflow-hidden"
                      >
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-5"
                          whileHover={{ scale: 1.5 }}
                          transition={{ duration: 0.4 }}
                        />
                        <span className="relative">{link.label}</span>
                      </Link>
                    </motion.div>
                  ))}
                </nav>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.4 }}
                  className="flex flex-col gap-3 pt-6 border-t border-border relative z-10"
                >
                  <Link to="/signin" className="w-full">
                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      className="w-full py-4 text-lg font-semibold text-foreground border-2 border-primary rounded-2xl hover:bg-primary/5 transition-colors relative overflow-hidden group"
                    >
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10"
                        initial={{ x: "-100%" }}
                        whileHover={{ x: "100%" }}
                        transition={{ duration: 0.6 }}
                      />
                      <span className="relative">Sign In</span>
                    </motion.button>
                  </Link>
                  <Link to="/signup" className="w-full">
                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      className="w-full py-4 text-lg font-semibold bg-gradient-to-r from-primary to-accent text-white rounded-2xl shadow-xl relative overflow-hidden group"
                    >
                      <motion.div
                        className="absolute inset-0 bg-white/20"
                        initial={{ scale: 0, borderRadius: "100%" }}
                        whileHover={{ scale: 2 }}
                        transition={{ duration: 0.5 }}
                      />
                      <span className="relative flex items-center justify-center gap-2">
                        Sign Up
                        <Sparkles className="w-5 h-5" />
                      </span>
                    </motion.button>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}