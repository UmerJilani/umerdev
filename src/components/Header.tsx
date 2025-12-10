import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Work", path: "/work" },
    { name: "Contact", path: "/contact" },
  ];

  const menuVariants = {
    closed: {
      opacity: 0,
      y: "-100%",
      transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] as const },
    },
    open: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] as const },
    },
  };

  const linkVariants = {
    closed: { opacity: 0, y: 50 },
    open: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: 0.1 + i * 0.1, duration: 0.5 },
    }),
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 md:px-12 py-6">
        {/* Works Link */}
        <Link
          to="/work"
          className="flex items-center gap-2 text-sm font-medium hover:text-accent transition-colors group"
        >
          <span>Works</span>
          <div className="grid grid-cols-2 gap-0.5">
            <span className="w-1.5 h-1.5 bg-foreground rounded-full group-hover:bg-accent transition-colors" />
            <span className="w-1.5 h-1.5 bg-foreground rounded-full group-hover:bg-accent transition-colors" />
            <span className="w-1.5 h-1.5 bg-foreground rounded-full group-hover:bg-accent transition-colors" />
            <span className="w-1.5 h-1.5 bg-foreground rounded-full group-hover:bg-accent transition-colors" />
          </div>
        </Link>

        {/* Logo */}
        <Link to="/" className="absolute left-1/2 -translate-x-1/2">
          <div className="flex items-center border border-foreground/30 px-4 py-2 hover:border-accent transition-colors">
            <span className="text-xs md:text-sm font-medium tracking-wider">Umer</span>
            <span className="w-px h-4 bg-foreground/30 mx-2" />
            <span className="text-xs md:text-sm font-medium tracking-wider">Jilani</span>
          </div>
        </Link>

        {/* Menu Button */}
        <button
          onClick={() => setIsMenuOpen(true)}
          className="flex items-center gap-3 text-sm font-medium hover:text-accent transition-colors group"
        >
          <span>Menu</span>
          <div className="flex flex-col gap-1.5">
            <span className="w-6 h-px bg-foreground group-hover:bg-accent transition-colors" />
            <span className="w-6 h-px bg-foreground group-hover:bg-accent transition-colors" />
          </div>
        </button>
      </header>

      {/* Fullscreen Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-background"
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
          >
            <div className="flex flex-col h-full px-6 md:px-12 py-6">
              {/* Menu Header */}
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Navigation</span>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center gap-3 text-sm font-medium hover:text-accent transition-colors group"
                >
                  <span>Close</span>
                  <div className="relative w-6 h-6">
                    <span className="absolute top-1/2 left-0 w-6 h-px bg-foreground rotate-45 group-hover:bg-accent transition-colors" />
                    <span className="absolute top-1/2 left-0 w-6 h-px bg-foreground -rotate-45 group-hover:bg-accent transition-colors" />
                  </div>
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex-1 flex flex-col justify-center items-start md:items-center gap-4 md:gap-6">
                {navItems.map((item, i) => (
                  <motion.div
                    key={item.name}
                    custom={i}
                    variants={linkVariants}
                    initial="closed"
                    animate="open"
                  >
                    <Link
                      to={item.path}
                      onClick={() => setIsMenuOpen(false)}
                      className={`text-5xl md:text-7xl lg:text-8xl font-display hover:text-accent transition-colors ${
                        location.pathname === item.path ? "text-accent" : ""
                      }`}
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* Menu Footer */}
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>Lahore, Pakistan</span>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  Instagram
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
