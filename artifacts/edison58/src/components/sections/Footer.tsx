import { Link } from "wouter";
import { MessageCircle, Mail } from "lucide-react";

const WHATSAPP_NUMBER = "5215512345678";
const EMAIL = "contacto@edison58.mx";

const navLinks = [
  { label: "Inicio", path: "/" },
  { label: "El Proyecto", path: "/proyecto" },
  { label: "Historia y Arquitectura", path: "/historia" },
  { label: "Quiénes Somos", path: "/quienes-somos" },
  { label: "Antes & Después", path: "/antes-despues" },
  { label: "Galería", path: "/galeria" },
  { label: "Ubicación", path: "/ubicacion" },
  { label: "Contacto", path: "/contacto" },
];

export default function Footer() {
  return (
    <footer style={{ background: "hsl(30 10% 3%)" }} className="border-t border-primary/10">
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-16 md:py-20">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="inline-block mb-6 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <span className="font-serif text-3xl tracking-[0.2em] text-foreground">EDISON</span>
                <div className="h-5 w-px bg-primary/40" />
                <span className="font-serif text-2xl text-primary tracking-[0.2em]">58</span>
              </div>
            </Link>
            <p className="font-sans text-xs text-foreground/35 leading-relaxed max-w-xs mb-6">
              Un edificio con legado arquitectónico en la Colonia Tabacalera, transformado para una nueva forma de habitar e invertir en la Ciudad de México.
            </p>
            <div className="border border-primary/15 px-4 py-3 inline-block">
              <p className="font-sans text-xs text-primary/50 tracking-[0.2em] uppercase">Patrimonio INBA / INAH</p>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-primary mb-6">Páginas</p>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.path + link.label}>
                  <Link
                    href={link.path}
                    className="font-sans text-sm text-foreground/35 hover:text-foreground/70 transition-colors duration-200 cursor-pointer"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-primary mb-6">Contacto</p>
            <div className="space-y-5 mb-8">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group"
              >
                <MessageCircle size={14} className="text-primary/45 group-hover:text-primary transition-colors duration-200" strokeWidth={1.5} />
                <span className="font-sans text-sm text-foreground/35 group-hover:text-foreground/65 transition-colors duration-200">+52 55 1234 5678</span>
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-3 group"
              >
                <Mail size={14} className="text-primary/45 group-hover:text-primary transition-colors duration-200" strokeWidth={1.5} />
                <span className="font-sans text-sm text-foreground/35 group-hover:text-foreground/65 transition-colors duration-200">{EMAIL}</span>
              </a>
            </div>
            <div className="space-y-1.5">
              <p className="font-sans text-xs text-foreground/20">BFC Arquitectos</p>
              <p className="font-sans text-xs text-foreground/20">Grupo Inmobiliario</p>
              <p className="font-sans text-xs text-foreground/20">Colonia Tabacalera · CDMX</p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-4 mb-8">
          <div className="h-px flex-1 bg-primary/10" />
          <svg width="30" height="10" viewBox="0 0 30 10" fill="none">
            <rect x="11" y="1" width="8" height="8" transform="rotate(45 15 5)" stroke="hsl(39 46% 61%)" strokeWidth="0.6" fill="none"/>
          </svg>
          <div className="h-px flex-1 bg-primary/10" />
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-foreground/20 font-sans text-xs">
          <p>© {new Date().getFullYear()} Edison 58 · BFC Arquitectos. Todos los derechos reservados.</p>
          <p>Las imágenes, renders y materiales gráficos son de carácter ilustrativo.</p>
        </div>
      </div>
    </footer>
  );
}
