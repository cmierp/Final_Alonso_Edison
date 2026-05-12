import { Link } from "wouter";
import { MessageCircle, Mail, MapPin } from "lucide-react";

const WHATSAPP_NUMBER = "+5214421128407";
const EMAIL = "contacto@edison58.mx";

const navLinks = [
  { label: "El Proyecto",           path: "/proyecto" },
  { label: "Historia y Arquitectura", path: "/historia" },
  { label: "Desarrollador",         path: "/desarrollador" },
  { label: "Galería",               path: "/galeria" },
  { label: "Contacto",              path: "/contacto" },
];

export default function Footer() {
  return (
    <footer style={{ background: "hsl(30 10% 3%)" }} className="border-t border-primary/10">

      {/* ── Cuerpo principal ── */}
      <div className="max-w-6xl mx-auto px-5 md:px-12 pt-12 md:pt-16 pb-10 md:pb-14">

        {/* Grid 3 columnas desktop / apilado mobile */}
        <div className="grid md:grid-cols-[1fr_auto_1fr] gap-10 md:gap-16 mb-10 md:mb-14">

          {/* ── Brand ── */}
          <div className="flex flex-col gap-5">
            <Link href="/" className="inline-block cursor-pointer">
              <div className="flex items-center gap-3">
                <span className="font-serif text-2xl md:text-3xl tracking-[0.2em] text-foreground">EDISON</span>
                <div className="h-4 w-px bg-primary/40" />
                <span className="font-serif text-xl md:text-2xl text-primary tracking-[0.2em]">58</span>
              </div>
            </Link>

            <p className="font-sans text-xs text-white/55 leading-relaxed max-w-[22rem]">
              Edificio histórico Art Déco en la Colonia Tabacalera, transformado en 11 departamentos únicos para habitar e invertir en el centro de la Ciudad de México.
            </p>

            <div className="flex items-center gap-2 mt-1">
              <div className="w-4 h-px bg-primary/30" />
              <span className="font-sans text-[10px] text-primary/55 tracking-[0.25em] uppercase">Patrimonio INBA · INAH</span>
            </div>
          </div>

          {/* ── Divisor vertical — solo desktop ── */}
          <div className="hidden md:flex flex-col items-center gap-2 pt-1">
            <div className="flex-1 w-px bg-primary/10" />
            <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
              <rect x="1" y="1" width="6" height="6" transform="rotate(45 4 4)" stroke="hsl(39 46% 61% / 0.35)" strokeWidth="0.8" fill="none"/>
            </svg>
            <div className="flex-1 w-px bg-primary/10" />
          </div>

          {/* ── Contacto + Nav ── */}
          <div className="grid grid-cols-2 md:grid-cols-1 gap-8 md:gap-8">

            {/* Contacto */}
            <div>
              <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-primary mb-5">Contacto directo</p>
              <div className="space-y-4">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 group"
                >
                  <MessageCircle size={13} className="text-primary/50 group-hover:text-primary transition-colors duration-200 mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                  <div>
                    <p className="font-sans text-xs text-white/70 group-hover:text-white/90 transition-colors duration-200 leading-snug">+52 1 442 112 8407</p>
                    <p className="font-sans text-[9px] text-white/35 mt-0.5">WhatsApp · respuesta inmediata</p>
                  </div>
                </a>
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex items-start gap-3 group"
                >
                  <Mail size={13} className="text-primary/50 group-hover:text-primary transition-colors duration-200 mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                  <div>
                    <p className="font-sans text-xs text-white/70 group-hover:text-white/90 transition-colors duration-200 leading-snug">{EMAIL}</p>
                    <p className="font-sans text-[9px] text-white/35 mt-0.5">Correo electrónico</p>
                  </div>
                </a>
                <div className="flex items-start gap-3">
                  <MapPin size={13} className="text-primary/35 mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                  <div>
                    <p className="font-sans text-xs text-white/55 leading-snug">Calle Edison 58</p>
                    <p className="font-sans text-[9px] text-white/35 mt-0.5">Colonia Tabacalera · Cuauhtémoc, CDMX</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Navegación */}
            <div>
              <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-primary mb-5">Páginas</p>
              <ul className="space-y-2.5">
                {navLinks.map((link) => (
                  <li key={link.path}>
                    <Link
                      href={link.path}
                      className="font-sans text-xs text-white/50 hover:text-white/80 transition-colors duration-200 cursor-pointer"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* ── Divisor ornamental ── */}
        <div className="flex items-center gap-4 mb-7 md:mb-8">
          <div className="h-px flex-1 bg-primary/8" />
          <svg width="24" height="8" viewBox="0 0 24 8" fill="none">
            <rect x="9" y="0.5" width="7" height="7" transform="rotate(45 12 4)" stroke="hsl(39 46% 61% / 0.3)" strokeWidth="0.7" fill="none"/>
          </svg>
          <div className="h-px flex-1 bg-primary/8" />
        </div>

        {/* ── Copyright ── */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 font-sans text-[10px] text-white/30 leading-relaxed">
          <p>© {new Date().getFullYear()} Edison 58 · BFC Arquitectos. Todos los derechos reservados.</p>
          <p className="sm:text-right">Imágenes y renders de carácter ilustrativo.</p>
        </div>
      </div>
    </footer>
  );
}
