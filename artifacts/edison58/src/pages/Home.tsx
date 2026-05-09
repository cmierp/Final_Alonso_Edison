import { motion } from "framer-motion";
import { Link } from "wouter";
import { ChevronDown, MapPin, Landmark, TrendingUp } from "lucide-react";

const DecoRule = () => (
  <div className="flex items-center justify-center gap-3 my-6">
    <div className="h-px w-10 bg-primary/35" />
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
      <rect x="1" y="1" width="8" height="8" transform="rotate(45 5 5)" stroke="hsl(39 46% 61%)" strokeWidth="0.8" fill="none"/>
    </svg>
    <div className="h-px w-10 bg-primary/35" />
  </div>
);

const valueCards = [
  {
    icon: MapPin,
    title: "Ubicación Estratégica",
    desc: "En el corazón de la Colonia Tabacalera, a minutos del Centro Histórico, Reforma y principales ejes urbanos de la CDMX.",
    link: "/ubicacion",
  },
  {
    icon: Landmark,
    title: "Diseño con Legado",
    desc: "Edificio catalogado por el INBA e INAH, obra de los maestros Kunhardt & Capilla. Patrimonio arquitectónico vivo.",
    link: "/historia",
  },
  {
    icon: TrendingUp,
    title: "Inversión Patrimonial",
    desc: "Una zona con alta demanda y plusvalía sostenida. Habitar o invertir en Edison 58 es posicionarse en la historia.",
    link: "/proyecto",
  },
];

const metrics = [
  { value: "80%+", label: "Obras terminadas en tiempo" },
  { value: "80%+", label: "Por debajo del presupuesto" },
  { value: "30+", label: "Años de experiencia" },
  { value: "0", label: "Accidentes graves" },
];

const exploreLinks = [
  { label: "El Proyecto", sub: "Espacios y renders", path: "/proyecto" },
  { label: "Historia", sub: "Kunhardt & Capilla", path: "/historia" },
  { label: "Quiénes Somos", sub: "Grupo y experiencia", path: "/quienes-somos" },
  { label: "Antes & Después", sub: "Transformaciones", path: "/antes-despues" },
  { label: "Galería", sub: "Renders e imágenes", path: "/galeria" },
  { label: "Ubicación", sub: "Tabacalera, CDMX", path: "/ubicacion" },
  { label: "Contacto", sub: "Agendar una visita", path: "/contacto" },
  { label: "WhatsApp", sub: "Respuesta inmediata", path: "/contacto" },
];

export default function Home() {
  const scrollDown = () => {
    document.getElementById("home-valor")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main>
      {/* ── HERO ── */}
      <section
        className="relative min-h-screen flex flex-col overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, hsl(30 22% 9%) 0%, hsl(30 15% 5%) 55%, hsl(30 10% 3%) 100%)",
        }}
      >
        {/* Subtle grid overlay */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
          <div className="deco-pattern absolute inset-0" />
        </div>

        {/* Vertical accent lines — desktop only, away from edges */}
        <div className="absolute left-16 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/20 to-transparent hidden xl:block pointer-events-none" />
        <div className="absolute right-16 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/20 to-transparent hidden xl:block pointer-events-none" />

        {/* Main content — padded for navbar (68px) + vertical breathing room */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center w-full px-5 sm:px-8 pt-20 pb-16 text-center">

          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="font-sans text-[10px] sm:text-xs tracking-[0.38em] uppercase text-primary/80 mb-6 sm:mb-8"
          >
            Colonia Tabacalera &nbsp;·&nbsp; Ciudad de México
          </motion.p>

          {/* Title block */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="w-full max-w-5xl mx-auto"
          >
            {/* EDISON */}
            <h1
              className="font-serif leading-none tracking-[0.12em] text-foreground/95"
              style={{
                fontSize: "clamp(2.8rem, 10vw, 8rem)",
                textShadow: "0 0 80px hsl(39 46% 61% / 0.12)",
              }}
            >
              EDISON
            </h1>

            {/* 58 with flanking rules */}
            <div className="flex items-center justify-center gap-3 sm:gap-5 mt-[-0.04em]">
              <div
                className="h-px flex-1 max-w-[60px] sm:max-w-[130px] bg-gradient-to-r from-transparent to-primary/40"
              />
              <span
                className="font-serif leading-none tracking-[0.18em] text-primary"
                style={{ fontSize: "clamp(2.2rem, 7.5vw, 6rem)" }}
              >
                58
              </span>
              <div
                className="h-px flex-1 max-w-[60px] sm:max-w-[130px] bg-gradient-to-l from-transparent to-primary/40"
              />
            </div>
          </motion.div>

          {/* Ornament */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0.5 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <DecoRule />
          </motion.div>

          {/* Punchline */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="font-serif italic text-foreground/80 max-w-lg mx-auto leading-snug"
            style={{ fontSize: "clamp(1rem, 2.2vw, 1.35rem)" }}
          >
            "Más que un desarrollo inmobiliario,<br className="hidden sm:block" /> es una declaración de diseño e historia."
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mt-8 sm:mt-10 w-full max-w-sm sm:max-w-none mx-auto"
          >
            <Link
              href="/contacto"
              data-testid="button-hero-agendar"
              className="px-8 sm:px-10 py-3.5 sm:py-4 bg-primary text-primary-foreground font-sans text-xs tracking-[0.22em] uppercase hover:bg-primary/90 transition-colors duration-250 text-center"
              style={{ boxShadow: "0 0 28px hsl(39 46% 61% / 0.22)" }}
            >
              Agendar Cita
            </Link>
            <Link
              href="/proyecto"
              data-testid="button-hero-proyecto"
              className="px-8 sm:px-10 py-3.5 sm:py-4 border border-primary/40 text-primary/90 font-sans text-xs tracking-[0.22em] uppercase hover:border-primary hover:text-primary hover:bg-primary/5 transition-all duration-250 text-center"
            >
              Conocer el Proyecto
            </Link>
          </motion.div>
        </div>

        {/* Scroll nudge */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer z-10"
          onClick={scrollDown}
          aria-label="Desplazar hacia abajo"
        >
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-1"
          >
            <span className="font-sans text-[9px] tracking-[0.35em] uppercase text-primary/30">
              Descubrir
            </span>
            <ChevronDown size={14} className="text-primary/30" />
          </motion.div>
        </motion.button>
      </section>

      {/* ── VALOR ── */}
      <section id="home-valor" className="py-24 md:py-32 px-6 md:px-12 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary tracking-[0.3em] text-xs uppercase font-sans mb-5">El Proyecto</p>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">
            Un inmueble con historia.<br />
            <span className="text-primary">Una oportunidad con futuro.</span>
          </h2>
          <p className="font-sans text-sm text-foreground/55 max-w-xl mx-auto leading-relaxed">
            Edison 58 no es únicamente un desarrollo inmobiliario. Es la recuperación y transformación de un edificio con valor arquitectónico en una de las zonas más céntricas de la Ciudad de México.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-primary/10 mb-16">
          {valueCards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
            >
              <Link
                href={card.link}
                className="bg-background p-10 md:p-12 group hover:bg-card transition-colors duration-500 block h-full cursor-pointer"
              >
                <div className="mb-8">
                  <div className="w-12 h-12 border border-primary/30 flex items-center justify-center mb-6 group-hover:border-primary transition-colors duration-300">
                    <card.icon size={20} className="text-primary" strokeWidth={1} />
                  </div>
                  <div className="h-px w-8 bg-primary/40 mb-6" />
                </div>
                <h3 className="font-serif text-xl md:text-2xl text-foreground mb-4">{card.title}</h3>
                <p className="font-sans text-sm text-foreground/50 leading-relaxed mb-6">{card.desc}</p>
                <span className="font-sans text-xs text-primary tracking-[0.2em] uppercase group-hover:tracking-[0.3em] transition-all duration-300">
                  Conocer más →
                </span>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-primary/10">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-background p-8 text-center"
            >
              <p className="font-serif text-4xl md:text-5xl text-primary mb-3">{m.value}</p>
              <p className="font-sans text-xs text-foreground/40 uppercase tracking-wide leading-snug">{m.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── EXPLORE ── */}
      <section
        className="py-20 md:py-28 px-6 md:px-12 relative"
        style={{ background: "hsl(30 15% 4%)" }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-primary tracking-[0.3em] text-xs uppercase font-sans mb-5">Explorar el Sitio</p>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground">Todo sobre Edison 58</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-primary/10">
            {exploreLinks.map((item) => (
              <Link
                key={item.path + item.label}
                href={item.path}
                className="bg-background p-8 group hover:bg-card transition-colors duration-300 flex flex-col justify-between min-h-[120px] cursor-pointer"
              >
                <div className="w-6 h-px bg-primary/30 group-hover:w-10 transition-all duration-300 mb-4" />
                <div>
                  <p className="font-serif text-base text-foreground group-hover:text-primary transition-colors duration-300">{item.label}</p>
                  <p className="font-sans text-xs text-foreground/30 mt-1">{item.sub}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
