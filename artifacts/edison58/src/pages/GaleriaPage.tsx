import PageHeader from "@/components/PageHeader";
import CTABanner from "@/components/CTABanner";
import { motion } from "framer-motion";
import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const categories = ["Todo", "Fachada", "Interiores", "Planos", "Contexto"];

const galleryItems = [
  { id: 1, label: "Fachada Principal", category: "Fachada", desc: "Vista exterior del edificio desde Calle Edison" },
  { id: 2, label: "Fachada — Detalle Ornamental", category: "Fachada", desc: "Relieves y molduras Art Déco originales" },
  { id: 3, label: "Fachada — Vista Lateral", category: "Fachada", desc: "Composición volumétrica del edificio" },
  { id: 4, label: "Interior — Suite Tipo A", category: "Interiores", desc: "Render habitacional — distribución y materiales" },
  { id: 5, label: "Interior — Sala de Estar", category: "Interiores", desc: "Espacio común con elementos originales" },
  { id: 6, label: "Interior — Recámara Principal", category: "Interiores", desc: "Render — tipología con recámara" },
  { id: 7, label: "Interior — Cocina", category: "Interiores", desc: "Diseño de cocina integrada" },
  { id: 8, label: "Planta Tipo — Nivel 2", category: "Planos", desc: "Distribución arquitectónica nivel tipo" },
  { id: 9, label: "Planta Baja", category: "Planos", desc: "Accesos, lobby y áreas comunes" },
  { id: 10, label: "Corte Transversal", category: "Planos", desc: "Relación entre niveles y espacios" },
  { id: 11, label: "Colonia Tabacalera", category: "Contexto", desc: "Entorno inmediato del proyecto" },
  { id: 12, label: "Contexto Urbano", category: "Contexto", desc: "Vista aérea — ubicación estratégica" },
];

export default function GaleriaPage() {
  const [activeCategory, setActiveCategory] = useState("Todo");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = activeCategory === "Todo"
    ? galleryItems
    : galleryItems.filter((g) => g.category === activeCategory);

  const currentIndex = lightbox !== null ? filtered.findIndex((g) => g.id === lightbox) : -1;

  const prev = () => {
    if (currentIndex > 0) setLightbox(filtered[currentIndex - 1].id);
  };
  const next = () => {
    if (currentIndex < filtered.length - 1) setLightbox(filtered[currentIndex + 1].id);
  };

  return (
    <main>
      <PageHeader
        label="Documentación Visual"
        title="Renders &"
        titleAccent="Archivo Arquitectónico"
        subtitle="Una selección curada de imágenes y renders del proyecto Edison 58, desde la fachada histórica hasta los interiores intervenidos."
      />

      <section className="py-14 md:py-28 px-4 md:px-12 max-w-6xl mx-auto">
        {/* Category filter — tabs editoriales con subrayado dorado */}
        <div className="border-b border-primary/15 mb-6 md:mb-12">
          <div className="flex overflow-x-auto scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                data-testid={`filter-${cat}`}
                className={`relative flex-shrink-0 px-4 md:px-7 pb-3 pt-0.5 font-sans text-[10px] md:text-xs tracking-[0.22em] uppercase whitespace-nowrap transition-colors duration-300 
                  ${activeCategory === cat
                    ? "text-primary"
                    : "text-white/40 hover:text-white/65"
                  }`}
              >
                {cat}
                {/* Línea activa — solapada sobre el borde del contenedor */}
                {activeCategory === cat && (
                  <motion.span
                    layoutId="gallery-filter-underline"
                    className="absolute bottom-0 left-0 right-0 h-px bg-primary"
                    style={{ marginBottom: "-1px" }}
                    transition={{ type: "spring", stiffness: 400, damping: 35 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Grid — 2 col mobile, 3 col md, 4 col lg */}
        <motion.div
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-px bg-primary/10"
        >
          {filtered.map((item, i) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              onClick={() => setLightbox(item.id)}
              data-testid={`gallery-item-${item.id}`}
              className="bg-background aspect-square relative group cursor-pointer overflow-hidden"
            >
              {/* Fondo */}
              <div
                className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
                style={{ background: `linear-gradient(${120 + i * 18}deg, hsl(30 15% ${5 + (i % 5) * 2}%), hsl(39 20% ${7 + (i % 4)}%))` }}
              />
              {/* Hover overlay — solo desktop */}
              <div className="absolute inset-0 bg-background/0 group-hover:bg-background/30 transition-all duration-500 hidden md:block" />
              <div className="absolute inset-0 flex flex-col justify-end p-4 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 hidden md:flex">
                <p className="font-sans text-[10px] text-primary uppercase tracking-[0.15em] mb-1">{item.category}</p>
                <p className="font-serif text-sm text-foreground">{item.label}</p>
              </div>
              {/* Etiqueta siempre visible (mobile y desktop sin hover) */}
              <div className="absolute bottom-0 left-0 right-0 p-2.5 md:p-4 bg-gradient-to-t from-background/80 to-transparent md:group-hover:opacity-0 transition-opacity duration-300">
                <p className="font-sans text-[8px] md:text-xs text-white/70 tracking-[0.12em] uppercase leading-tight line-clamp-1">{item.label}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <p className="font-sans text-xs text-white/45 text-center mt-5 md:mt-6">
          Imágenes y renders de carácter ilustrativo. Sujetos a actualización.
        </p>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-background/97 flex flex-col items-center justify-center p-4 md:p-6"
          onClick={() => setLightbox(null)}
        >
          {/* Close */}
          <button
            data-testid="button-lightbox-close"
            className="absolute top-4 right-4 md:top-6 md:right-6 text-white/60 hover:text-white transition-colors p-2"
            onClick={() => setLightbox(null)}
          >
            <X size={20} />
          </button>

          {/* Counter */}
          <p className="absolute top-4 left-4 md:top-6 md:left-6 font-sans text-xs text-white/35">
            {currentIndex + 1} / {filtered.length}
          </p>

          {/* Prev / Next — pegados a los bordes, área táctil grande */}
          {currentIndex > 0 && (
            <button
              data-testid="button-lightbox-prev"
              className="absolute left-0 top-1/2 -translate-y-1/2 h-20 w-12 md:w-16 flex items-center justify-center text-white/50 hover:text-primary transition-colors"
              onClick={(e) => { e.stopPropagation(); prev(); }}
            >
              <ChevronLeft size={28} />
            </button>
          )}
          {currentIndex < filtered.length - 1 && (
            <button
              data-testid="button-lightbox-next"
              className="absolute right-0 top-1/2 -translate-y-1/2 h-20 w-12 md:w-16 flex items-center justify-center text-white/50 hover:text-primary transition-colors"
              onClick={(e) => { e.stopPropagation(); next(); }}
            >
              <ChevronRight size={28} />
            </button>
          )}

          {/* Contenido */}
          <div
            className="w-full max-w-3xl mx-auto px-10 md:px-16"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Imagen placeholder */}
            <div
              className="w-full aspect-video border border-primary/20 flex items-center justify-center mb-3 md:mb-4"
              style={{ background: "linear-gradient(135deg, hsl(30 15% 8%), hsl(39 20% 12%))" }}
            >
              <p className="font-serif text-lg md:text-2xl text-white/30 text-center px-4">
                {filtered[currentIndex]?.label}
              </p>
            </div>

            {/* Meta */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-sans text-[10px] text-primary uppercase tracking-[0.2em] mb-1">
                  {filtered[currentIndex]?.category}
                </p>
                <p className="font-serif text-sm md:text-base text-white/85">
                  {filtered[currentIndex]?.label}
                </p>
                <p className="font-sans text-xs text-white/50 mt-0.5">
                  {filtered[currentIndex]?.desc}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      <CTABanner
        title="¿Te gustaría ver el proyecto en persona?"
        subtitle="Agenda una visita y recorre Edison 58 con uno de nuestros asesores. La arquitectura cobra vida cuando la experimentas."
      />
    </main>
  );
}
