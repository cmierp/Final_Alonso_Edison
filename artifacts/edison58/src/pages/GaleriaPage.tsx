import PageHeader from "@/components/PageHeader";
import CTABanner from "@/components/CTABanner";
import { motion } from "framer-motion";
import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

import imgHabitacion from "@assets/Interior_habitacion_1778621391979.jpg";
import imgHabitacion2 from "@assets/Interior_habitacion2_1778621391980.jpg";
import imgSala from "@assets/Interior_sala_1778621391981.jpg";
import imgTerraza from "@assets/Interior_terraza_1778621391981.jpg";
import imgBano from "@assets/Interior_bano_1778621391985.jpg";
import imgBano2 from "@assets/Interior_bano2_1778621391985.jpg";
import imgPlantaBaja from "@assets/planta_baja_1778621391983.png";
import imgNivel12 from "@assets/planta_unoydos_1778621391983.png";
import imgNivel3 from "@assets/NIVEL3_1778621391982.png";
import imgMapaPlantas from "@assets/mapa_plantas_1778621391982.png";
import imgPB3 from "@assets/PB3_1778621391983.png";
import imgDep101 from "@assets/DEP101Y201_1778621391984.png";
import imgDep103 from "@assets/dep103y203_1778621391984.png";
import imgDep301 from "@assets/dep301_1778621391984.png";
import imgDep303 from "@assets/dep303_1778621391985.png";

const categories = ["Todo", "Interiores", "Planos"];

const galleryItems = [
  { id: 1,  label: "Recámara — Tipo A",         category: "Interiores", desc: "Render interior con acabados cálidos y tonos verdes", src: imgHabitacion },
  { id: 2,  label: "Suite Principal",            category: "Interiores", desc: "Lámpara Art Déco y ventanal circular característico", src: imgHabitacion2 },
  { id: 3,  label: "Sala - Comedor - Cocina",    category: "Interiores", desc: "Espacio integrado con cocina de mármol y sillas verdes", src: imgSala },
  { id: 4,  label: "Terraza Privada",            category: "Interiores", desc: "Terraza con vista a la colonia Tabacalera al atardecer", src: imgTerraza },
  { id: 5,  label: "Baño — Acabados Blancos",    category: "Interiores", desc: "Baño en mármol blanco con herrajes dorados", src: imgBano },
  { id: 6,  label: "Baño — Acabados Ámbar",      category: "Interiores", desc: "Baño con iluminación cálida y herrajes dorados", src: imgBano2 },
  { id: 7,  label: "Plantas Tipo",               category: "Planos",    desc: "Resumen de la distribución por nivel", src: imgMapaPlantas },
  { id: 8,  label: "Planta Baja",                category: "Planos",    desc: "Entrada, lobby, PB 1–3 y áreas comunes", src: imgPlantaBaja },
  { id: 9,  label: "Niveles 1 y 2",              category: "Planos",    desc: "Dep. 101–103 y terrazas privadas", src: imgNivel12 },
  { id: 10, label: "Nivel 3",                    category: "Planos",    desc: "Dep. 401–402 y roof gardens", src: imgNivel3 },
  { id: 11, label: "Dep. PB 3 — 58.56 m²",      category: "Planos",    desc: "Estancia, cocina, 2 recámaras y terraza", src: imgPB3 },
  { id: 12, label: "Dep. 101 y 201 — 49.14 m²", category: "Planos",    desc: "Distribución 2 recámaras con terraza de 1.67 m²", src: imgDep101 },
  { id: 13, label: "Dep. 103 y 203 — 58.56 m²", category: "Planos",    desc: "2 recámaras + terrazas de 3.90 m²", src: imgDep103 },
  { id: 14, label: "Dep. 301 — 39.52 m²",       category: "Planos",    desc: "1 recámara + roof garden 23.82 m²", src: imgDep301 },
  { id: 15, label: "Dep. 303 — 41.50 m²",       category: "Planos",    desc: "1 recámara + roof garden 21.30 m²", src: imgDep303 },
];

export default function GaleriaPage() {
  const [activeCategory, setActiveCategory] = useState("Todo");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = activeCategory === "Todo"
    ? galleryItems
    : galleryItems.filter((g) => g.category === activeCategory);

  const currentIndex = lightbox !== null ? filtered.findIndex((g) => g.id === lightbox) : -1;
  const currentItem = currentIndex >= 0 ? filtered[currentIndex] : null;

  const prev = () => { if (currentIndex > 0) setLightbox(filtered[currentIndex - 1].id); };
  const next = () => { if (currentIndex < filtered.length - 1) setLightbox(filtered[currentIndex + 1].id); };

  return (
    <main>
      <PageHeader
        label="Documentación Visual"
        title="Renders &"
        titleAccent="Archivo Arquitectónico"
        subtitle="Una selección curada de imágenes y renders del proyecto Edison 58, desde los interiores intervenidos hasta los planos por tipología."
      />

      <section className="py-14 md:py-28 px-4 md:px-12 max-w-6xl mx-auto">
        {/* Filtros */}
        <div className="flex items-center gap-px mb-6 md:mb-12 overflow-x-auto pb-px">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              data-testid={`filter-${cat}`}
              className={`px-4 md:px-6 py-2.5 md:py-3 font-sans text-[10px] md:text-xs tracking-[0.18em] md:tracking-[0.2em] uppercase whitespace-nowrap transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-white/65 hover:text-white/85"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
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
              {/* Imagen real */}
              <img
                src={item.src}
                alt={item.label}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Overlay — ligero para que las imágenes respiren */}
              <div className="absolute inset-0 bg-background/12 group-hover:bg-background/4 transition-colors duration-500" />
              {/* Etiqueta siempre visible en la parte inferior */}
              <div className="absolute bottom-0 left-0 right-0 p-2.5 md:p-3 bg-gradient-to-t from-background/72 via-background/32 to-transparent">
                <p className="font-sans text-[7px] md:text-[10px] text-white/80 tracking-[0.1em] uppercase leading-tight line-clamp-1">
                  {item.label}
                </p>
              </div>
              {/* Hover detail — solo desktop */}
              <div className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:flex">
                <p className="font-sans text-[9px] text-primary uppercase tracking-[0.15em] mb-0.5">{item.category}</p>
                <p className="font-serif text-sm text-white">{item.label}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <p className="font-sans text-xs text-white/40 text-center mt-5 md:mt-6">
          Imágenes y renders de carácter ilustrativo. Sujetos a actualización.
        </p>
      </section>

      {/* Lightbox */}
      {lightbox !== null && currentItem && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-background/97 flex flex-col items-center justify-center p-4 md:p-6"
          onClick={() => setLightbox(null)}
        >
          {/* Cerrar */}
          <button
            data-testid="button-lightbox-close"
            className="absolute top-4 right-4 md:top-6 md:right-6 text-white/55 hover:text-white transition-colors p-2"
            onClick={() => setLightbox(null)}
          >
            <X size={20} />
          </button>

          {/* Contador */}
          <p className="absolute top-4 left-4 md:top-6 md:left-6 font-sans text-xs text-white/30">
            {currentIndex + 1} / {filtered.length}
          </p>

          {/* Prev */}
          {currentIndex > 0 && (
            <button
              data-testid="button-lightbox-prev"
              className="absolute left-0 top-1/2 -translate-y-1/2 h-24 w-12 md:w-16 flex items-center justify-center text-white/45 hover:text-primary transition-colors"
              onClick={(e) => { e.stopPropagation(); prev(); }}
            >
              <ChevronLeft size={28} />
            </button>
          )}

          {/* Next */}
          {currentIndex < filtered.length - 1 && (
            <button
              data-testid="button-lightbox-next"
              className="absolute right-0 top-1/2 -translate-y-1/2 h-24 w-12 md:w-16 flex items-center justify-center text-white/45 hover:text-primary transition-colors"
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
            {/* Imagen */}
            <div className="w-full border border-primary/15 overflow-hidden mb-3 md:mb-4">
              <img
                src={currentItem.src}
                alt={currentItem.label}
                className="w-full max-h-[55vh] object-contain bg-background"
              />
            </div>

            {/* Meta */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-sans text-[10px] text-primary uppercase tracking-[0.2em] mb-1">
                  {currentItem.category}
                </p>
                <p className="font-serif text-sm md:text-base text-white/90">
                  {currentItem.label}
                </p>
                <p className="font-sans text-xs text-white/50 mt-0.5">
                  {currentItem.desc}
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
