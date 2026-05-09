import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Proyecto", id: "proyecto" },
  { label: "Historia", id: "historia" },
  { label: "Nosotros", id: "nosotros" },
  { label: "Galería", id: "galeria" },
  { label: "Ubicación", id: "ubicacion" },
  { label: "Contacto", id: "contacto" },
];

export default function Navbar() {
  const [visible, setVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.6);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      <AnimatePresence>
        {visible && (
          <motion.nav
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -80, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed top-0 left-0 right-0 z-40 border-b border-primary/15"
            style={{ background: "hsl(30 15% 5% / 0.97)", backdropFilter: "blur(12px)" }}
          >
            <div className="max-w-6xl mx-auto px-6 md:px-12 flex items-center justify-between h-16">
              {/* Logo */}
              <button
                onClick={() => scrollTo("inicio")}
                className="flex items-center gap-3"
                data-testid="nav-logo"
              >
                <span className="font-serif text-lg tracking-[0.2em] text-foreground">EDISON</span>
                <div className="h-4 w-px bg-primary/40" />
                <span className="font-serif text-lg text-primary tracking-[0.15em]">58</span>
              </button>

              {/* Desktop links */}
              <div className="hidden md:flex items-center gap-8">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollTo(link.id)}
                    data-testid={`nav-link-${link.id}`}
                    className="font-sans text-xs tracking-[0.2em] uppercase text-foreground/50 hover:text-primary transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                ))}
              </div>

              {/* CTA + Mobile menu */}
              <div className="flex items-center gap-4">
                <button
                  onClick={() => scrollTo("contacto")}
                  data-testid="nav-cta"
                  className="hidden md:block px-6 py-2 bg-primary text-primary-foreground font-sans text-xs tracking-[0.2em] uppercase hover:bg-primary/90 transition-colors duration-200"
                >
                  Agendar Cita
                </button>
                <button
                  onClick={() => setMenuOpen(!menuOpen)}
                  data-testid="nav-menu-toggle"
                  className="md:hidden text-foreground/60 hover:text-foreground transition-colors"
                >
                  {menuOpen ? <X size={20} /> : <Menu size={20} />}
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
                  className="md:hidden border-t border-primary/10 overflow-hidden"
                  style={{ background: "hsl(30 15% 5%)" }}
                >
                  <div className="px-6 py-6 space-y-4">
                    {navLinks.map((link) => (
                      <button
                        key={link.id}
                        onClick={() => scrollTo(link.id)}
                        className="block w-full text-left font-sans text-sm tracking-[0.2em] uppercase text-foreground/60 hover:text-primary transition-colors duration-200 py-2 border-b border-primary/10"
                      >
                        {link.label}
                      </button>
                    ))}
                    <button
                      onClick={() => scrollTo("contacto")}
                      className="w-full mt-4 py-3 bg-primary text-primary-foreground font-sans text-sm tracking-[0.2em] uppercase"
                    >
                      Agendar Cita
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
