import PageHeader from "@/components/PageHeader";
import CTABanner from "@/components/CTABanner";
import { motion } from "framer-motion";

const objetivos = [
  "Mejorar el entorno urbano",
  "Generar plusvalía en las zonas de intervención",
  "Crear vivienda en zonas urbanas estratégicas",
  "Cubrir la demanda de vivienda en la república",
  "Generar fuentes de empleo formal",
  "Fomentar la inversión patrimonial inmobiliaria",
  "Eficientar y dignificar espacios existentes",
];

const metrics = [
  { value: "80%+", label: "Obras terminadas en tiempo o antes", detail: "Metodología propia de planeación y control" },
  { value: "80%+", label: "Proyectos finalizados bajo presupuesto", detail: "Supervisión rigurosa con herramientas propias" },
  { value: "0", label: "Accidentes graves en obra", detail: "Seguridad como principio irrenunciable" },
  { value: "30+", label: "Años en el sector inmobiliario", detail: "Trayectoria y experiencia comprobada" },
];

const proyectos = [
  {
    nombre: "Georgia",
    colonia: "Nápoles, CDMX",
    departamentos: 12,
    comercializacion: "4 meses",
    absorcion: "3 dep / mes",
  },
  {
    nombre: "Gabriel Mancera",
    colonia: "Del Valle, CDMX",
    departamentos: 8,
    comercializacion: "3 meses",
    absorcion: "2.6 dep / mes",
  },
  {
    nombre: "Orozco y Berra",
    colonia: "Buenavista, CDMX",
    departamentos: 15,
    comercializacion: "5 meses",
    absorcion: "3 dep / mes",
  },
  {
    nombre: "Mitla",
    colonia: "Narvarte, CDMX",
    departamentos: 10,
    comercializacion: "4 meses",
    absorcion: "2.5 dep / mes",
  },
];

const fade = (i = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay: i * 0.1 },
});

export default function DesarrolladorPage() {
  return (
    <main>
      <PageHeader
        label="El Equipo"
        title="Quiénes desarrollan"
        titleAccent="Edison 58"
        subtitle="Un grupo inmobiliario con más de 30 años transformando edificios en zonas céntricas de la Ciudad de México."
      />

      {/* Grupo + BFC */}
      <section className="py-20 md:py-28 px-6 md:px-12 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-px bg-primary/10 mb-24">
          <motion.div {...fade()} className="bg-background p-10 md:p-14">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-8 h-px bg-primary" />
              <span className="text-primary text-xs tracking-[0.3em] uppercase font-sans">Grupo Inmobiliario</span>
            </div>
            <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-6 leading-snug">
              Tres décadas transformando la ciudad
            </h2>
            <p className="font-sans text-sm text-foreground/55 leading-relaxed mb-5">
              Somos un grupo inmobiliario especializado en identificar y transformar edificios en las zonas más céntricas y singulares de la Ciudad de México. Cada proyecto que emprendemos genera valor real para habitantes e inversionistas.
            </p>
            <p className="font-sans text-sm text-foreground/55 leading-relaxed mb-5">
              Somos conscientes de la urgente necesidad de vivienda en el país. Por eso cada intervención está orientada a transformar espacios existentes, mejorar el entorno y crear patrimonio duradero.
            </p>
            <p className="font-sans text-sm text-foreground/55 leading-relaxed">
              No construimos solo metros cuadrados. Construimos identidad urbana, valor patrimonial y oportunidades de vida.
            </p>
          </motion.div>

          <motion.div {...fade(0.1)} className="bg-card p-10 md:p-14">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-8 h-px bg-primary" />
              <span className="text-primary text-xs tracking-[0.3em] uppercase font-sans">BFC Arquitectos</span>
            </div>
            <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-6 leading-snug">
              Ingeniería de obra con visión estratégica
            </h2>
            <p className="font-sans text-sm text-foreground/55 leading-relaxed mb-5">
              BFC Arquitectos es un equipo de profesionales con experiencia nacional e internacional en coordinación, supervisión y administración de obras medianas y grandes.
            </p>
            <p className="font-sans text-sm text-foreground/55 leading-relaxed mb-6">
              Aplicamos herramientas y metodologías propias para ejecutar proyectos con objetivos claros de tiempo, costo y calidad.
            </p>
            <div className="border border-primary/20 p-6">
              <p className="font-sans text-xs text-foreground/35 tracking-[0.2em] uppercase mb-4">Sistema de Control</p>
              <div className="space-y-2.5">
                {[
                  "Coordinación y supervisión de obra",
                  "Gerencia de proyectos de edificación",
                  "Plataformas informáticas propias",
                  "Control Total de Obra — tiempo, costo y calidad",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <div className="w-1 h-1 bg-primary flex-shrink-0 mt-1.5" />
                    <p className="font-sans text-xs text-foreground/55">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Objectives */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-start">
          <motion.div {...fade()}>
            <p className="text-primary tracking-[0.3em] text-xs uppercase font-sans mb-6">Nuestra Misión</p>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6 leading-tight">
              Transformar edificios.<br />
              <span className="text-primary">Mejorar ciudades.</span><br />
              Crear valor.
            </h2>
            <p className="font-sans text-sm text-foreground/50 leading-relaxed">
              Cada proyecto es una oportunidad de devolver a la ciudad un espacio con dignidad, función y belleza. Nuestros objetivos no son solo empresariales — son urbanos y sociales.
            </p>
          </motion.div>
          <div className="space-y-px">
            {objetivos.map((obj, i) => (
              <motion.div
                key={obj}
                {...fade(i * 0.07)}
                className="flex items-center gap-6 p-5 bg-card border-b border-primary/10 group hover:bg-background transition-colors duration-300"
              >
                <span className="font-serif text-xl text-primary/20 group-hover:text-primary/50 transition-colors w-7 text-right flex-shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="w-px h-4 bg-primary/15 flex-shrink-0" />
                <p className="font-sans text-sm text-foreground/60 group-hover:text-foreground/85 transition-colors">{obj}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="py-20 md:py-24 px-6 md:px-12" style={{ background: "hsl(30 15% 4%)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-primary tracking-[0.3em] text-xs uppercase font-sans mb-5">Trayectoria</p>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
              Experiencia que se mide<br />
              <span className="text-primary">en resultados</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-primary/10">
            {metrics.map((m, i) => (
              <motion.div
                key={m.label}
                {...fade(i * 0.12)}
                className="bg-background p-8 md:p-12 text-center"
              >
                <p
                  className="font-serif text-5xl md:text-6xl text-primary mb-4"
                  style={{ textShadow: "0 0 40px hsl(39 46% 61% / 0.2)" }}
                >
                  {m.value}
                </p>
                <div className="w-6 h-px bg-primary/40 mx-auto mb-4" />
                <p className="font-sans text-xs text-foreground/70 font-medium tracking-wide mb-2 leading-snug">{m.label}</p>
                <p className="font-sans text-xs text-foreground/30 leading-relaxed">{m.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experiencia previa */}
      <section className="py-20 md:py-28 px-6 md:px-12 max-w-6xl mx-auto">
        <div className="mb-14">
          <p className="text-primary tracking-[0.3em] text-xs uppercase font-sans mb-5">Experiencia Previa</p>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
            Proyectos entregados
          </h2>
          <p className="font-sans text-sm text-foreground/40 max-w-lg leading-relaxed">
            Una muestra de los desarrollos inmobiliarios completados, con resultados de comercialización y absorción de mercado.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-px bg-primary/10">
          {proyectos.map((p, i) => (
            <motion.div
              key={p.nombre}
              {...fade(i * 0.1)}
              className="bg-background"
            >
              {/* Before/After placeholder */}
              <div className="grid grid-cols-2 gap-px bg-primary/10">
                <div
                  className="aspect-[4/3] flex flex-col items-center justify-center gap-2 p-4"
                  style={{ background: "hsl(30 15% 7%)" }}
                >
                  <p className="font-sans text-[9px] text-foreground/20 tracking-[0.25em] uppercase">Antes</p>
                  <div className="w-8 h-px bg-primary/20" />
                </div>
                <div
                  className="aspect-[4/3] flex flex-col items-center justify-center gap-2 p-4"
                  style={{ background: "hsl(39 15% 9%)" }}
                >
                  <p className="font-sans text-[9px] text-primary/40 tracking-[0.25em] uppercase">Después</p>
                  <div className="w-8 h-px bg-primary/40" />
                </div>
              </div>

              {/* Info */}
              <div className="p-8">
                <div className="flex items-start justify-between mb-5">
                  <div>
                    <h3 className="font-serif text-xl text-foreground">{p.nombre}</h3>
                    <p className="font-sans text-xs text-primary tracking-[0.18em] uppercase mt-0.5">{p.colonia}</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { k: "Departamentos", v: String(p.departamentos) },
                    { k: "Comercialización", v: p.comercializacion },
                    { k: "Absorción mensual", v: p.absorcion },
                  ].map(({ k, v }) => (
                    <div key={k}>
                      <p className="font-sans text-[10px] text-primary/40 tracking-[0.18em] uppercase mb-1">{k}</p>
                      <p className="font-sans text-sm text-foreground/70">{v}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="font-sans text-xs text-foreground/20 text-center mt-6">
          Los datos de comercialización son referenciales. Los renders antes/después serán reemplazados por imágenes reales del proyecto.
        </p>
      </section>

      <CTABanner
        title="Trabaja con un equipo de 30 años de experiencia"
        subtitle="Nos avalan décadas de proyectos exitosos y un compromiso claro con la calidad, el presupuesto y la seguridad en cada obra."
      />
    </main>
  );
}
