import { Link, useLocation } from "react-router-dom";
import { motion } from "motion/react";

export default function Navbar() {
  const location = useLocation();
  
  const navLinks = [
    { name: "Expertise", path: "/" },
    { name: "Services", path: "/services" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 glass-nav border-b border-outline-variant/10">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-8 py-4">
        <Link to="/" className="text-xl font-bold tracking-tighter text-on-background">
          Aethon Consult
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-sans tracking-tight transition-all relative py-1 ${
                  isActive 
                    ? "text-primary font-semibold" 
                    : "text-secondary hover:text-primary"
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                  />
                )}
              </Link>
            );
          })}
        </div>
        
        <Link 
          to="/contact"
          className="aethon-gradient text-white px-8 py-3 rounded-full font-semibold text-sm hover:opacity-90 active:scale-95 transition-all shadow-lg shadow-primary/10"
        >
          Get Started
        </Link>
      </div>
    </nav>
  );
}
