import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Proyecto", path: "/proyecto" },
  { label: "Historia", path: "/historia" },
  { label: "Quiénes Somos", path: "/quienes-somos" },
  { label: "Antes & Después", path: "/antes-despues" },
  { label: "Galería", path: "/galeria" },
  { label: "Ubicación", path: "/ubicacion" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0 });
  }, [location]);

  const isHome = location === "/";

  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 border-b transition-all duration-500"
      style={{
        background: scrolled || !isHome ? "hsl(30 15% 5% / 0.97)" : "transparent",
        backdropFilter: scrolled || !isHome ? "blur(12px)" : "none",
        borderColor: scrolled || !isHome ? "hsl(39 46% 61% / 0.12)" : "transparent",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <Link
          href="/"
          data-testid="nav-logo"
          className="flex items-center gap-3 group cursor-pointer"
        >
          <span className="font-serif text-xl tracking-[0.25em] text-foreground group-hover:text-primary transition-colors duration-300">EDISON</span>
          <div className="h-4 w-px bg-primary/40" />
          <span className="font-serif text-xl text-primary tracking-[0.2em]">58</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              data-testid={`nav-link-${link.path.replace("/", "")}`}
              className={`font-sans text-xs tracking-[0.18em] uppercase transition-colors duration-200 ${location === link.path ? "text-primary" : "text-foreground/45 hover:text-primary"}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA + mobile toggle */}
        <div className="flex items-center gap-4">
          <Link
            href="/contacto"
            data-testid="nav-cta"
            className="hidden md:flex items-center px-6 py-2.5 bg-primary text-primary-foreground font-sans text-xs tracking-[0.2em] uppercase hover:bg-primary/90 transition-colors duration-200"
          >
            Agendar Cita
          </Link>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            data-testid="nav-menu-toggle"
            className="lg:hidden text-foreground/60 hover:text-foreground transition-colors p-1"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden border-t border-primary/10 overflow-hidden"
            style={{ background: "hsl(30 15% 5%)" }}
          >
            <div className="px-6 py-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`block w-full text-left font-sans text-sm tracking-[0.18em] uppercase py-3 border-b border-primary/10 transition-colors duration-200 ${location === link.path ? "text-primary" : "text-foreground/55 hover:text-primary"}`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contacto"
                className="block w-full text-center mt-6 py-3.5 bg-primary text-primary-foreground font-sans text-sm tracking-[0.2em] uppercase"
              >
                Agendar Cita
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
