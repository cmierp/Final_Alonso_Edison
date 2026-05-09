import { MessageCircle, Mail } from "lucide-react";

const WHATSAPP_NUMBER = "5215512345678";
const EMAIL = "contacto@edison58.mx";

export default function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const links = [
    { label: "El Proyecto", id: "proyecto" },
    { label: "Historia", id: "historia" },
    { label: "Quiénes Somos", id: "nosotros" },
    { label: "Resultados", id: "resultados" },
    { label: "Galería", id: "galeria" },
    { label: "Ubicación", id: "ubicacion" },
    { label: "Contacto", id: "contacto" },
  ];

  return (
    <footer style={{ background: "hsl(30 10% 3%)" }} className="border-t border-primary/10">
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-16 md:py-20">
        {/* Top */}
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="mb-6">
              <h3 className="font-serif text-3xl tracking-[0.2em] text-foreground">EDISON</h3>
              <div className="flex items-center gap-3 mt-1">
                <div className="h-px w-8 bg-primary/40" />
                <span className="font-serif text-xl text-primary tracking-[0.2em]">58</span>
              </div>
            </div>
            <p className="font-sans text-xs text-foreground/40 leading-relaxed max-w-xs">
              Un edificio con legado arquitectónico en la Colonia Tabacalera, transformado para una nueva forma de habitar e invertir en la Ciudad de México.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-primary mb-6">Navegación</p>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className="font-sans text-sm text-foreground/40 hover:text-foreground/80 transition-colors duration-200 text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-primary mb-6">Contacto</p>
            <div className="space-y-4 mb-8">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group"
              >
                <MessageCircle size={14} className="text-primary/50 group-hover:text-primary transition-colors duration-200" strokeWidth={1.5} />
                <span className="font-sans text-sm text-foreground/40 group-hover:text-foreground/70 transition-colors duration-200">+52 55 1234 5678</span>
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-3 group"
              >
                <Mail size={14} className="text-primary/50 group-hover:text-primary transition-colors duration-200" strokeWidth={1.5} />
                <span className="font-sans text-sm text-foreground/40 group-hover:text-foreground/70 transition-colors duration-200">{EMAIL}</span>
              </a>
            </div>

            <div className="space-y-1">
              <p className="font-sans text-xs text-foreground/25">BFC Arquitectos</p>
              <p className="font-sans text-xs text-foreground/25">Grupo Inmobiliario</p>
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
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-foreground/20 font-sans text-xs">
          <p>© {new Date().getFullYear()} Edison 58 · BFC Arquitectos. Todos los derechos reservados.</p>
          <p>Las imágenes, renders y materiales gráficos son de carácter ilustrativo.</p>
        </div>
      </div>
    </footer>
  );
}
