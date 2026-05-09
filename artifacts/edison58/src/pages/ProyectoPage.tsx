import PageHeader from "@/components/PageHeader";
import CTABanner from "@/components/CTABanner";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const placeholders = [
  { label: "Fachada Principal", sub: "Vista exterior del edificio" },
  { label: "Render — Suite Tipo A", sub: "Espacios habitacionales" },
  { label: "Render — Suite Tipo B", sub: "Distribución y tipología" },
  { label: "Lobby y Acceso", sub: "Área de ingreso restaurada" },
  { label: "Planos Arquitectónicos", sub: "Tipologías disponibles" },
  { label: "Detalles Art Déco", sub: "Elementos de conservación" },
  { label: "Terraza / Áreas Comunes", sub: "Amenidades del proyecto" },
  { label: "Render 3D General", sub: "Vista panorámica del desarrollo" },
];

const tipologias = [
  { tipo: "Suite Studio", area: "Por definir", desc: "Espacios compactos de alto diseño, ideales para inversión o habitación individual." },
  { tipo: "Departamento 1 Rec.", area: "Por definir", desc: "Distribución funcional con recámara independiente y sala de estar integrada." },
  { tipo: "Departamento 2 Rec.", area: "Por definir", desc: "Opción familiar con dos recámaras, máximo aprovechamiento del espacio histórico." },
];

export default function ProyectoPage() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <main>
      <PageHeader
        label="El Desarrollo"
        title="Edison 58"
        titleAccent="Una nueva etapa para un edificio con historia"
        subtitle="Renovación, preservación y comercialización de espacios habitacionales de alto valor arquitectónico en la Colonia Tabacalera, CDMX."
      />

      {/* Descripción */}
      <section className="py-20 md:py-28 px-6 md:px-12 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-primary tracking-[0.3em] text-xs uppercase font-sans mb-6">El Edificio</p>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6 leading-tight">
              Un edificio que habla<br />por sí mismo
            </h2>
            <p className="font-sans text-sm text-foreground/55 leading-relaxed mb-5">
              Edison 58 es un edificio con valor histórico y arquitectónico ubicado en la Colonia Tabacalera, una de las zonas más céntricas y conectadas de la Ciudad de México. Diseñado por los reconocidos arquitectos Teodoro Kunhardt y Joaquín Capilla, el inmueble forma parte del patrimonio arquitectónico catalogado por el INBA e INAH.
            </p>
            <p className="font-sans text-sm text-foreground/55 leading-relaxed mb-5">
              La intervención en Edison 58 está concebida para renovar y preservar sus elementos originales, poniendo en valor la arquitectura Art Déco que lo define, al tiempo que se incorporan los estándares de habitabilidad y confort contemporáneos.
            </p>
            <p className="font-sans text-sm text-foreground/55 leading-relaxed">
              El resultado es una oportunidad única para habitar o invertir en un inmueble con identidad, en una zona que combina el valor del pasado con las oportunidades del futuro.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="space-y-px"
          >
            {[
              { label: "Ubicación", value: "Calle Edison 58, Colonia Tabacalera" },
              { label: "Alcaldía", value: "Cuauhtémoc, Ciudad de México" },
              { label: "Código Postal", value: "06030" },
              { label: "Tipo", value: "Edificio histórico — uso habitacional" },
              { label: "Clasificación", value: "Patrimonio INBA / INAH" },
              { label: "Arquitectos", value: "Teodoro Kunhardt & Joaquín Capilla" },
              { label: "Estilo", value: "Art Déco / Neogótico Civil" },
              { label: "Estado", value: "En proceso de intervención" },
            ].map((item) => (
              <div key={item.label} className="flex gap-6 py-4 border-b border-primary/10">
                <span className="font-sans text-xs text-primary/60 tracking-wide uppercase w-32 flex-shrink-0 pt-0.5">{item.label}</span>
                <span className="font-sans text-sm text-foreground/70">{item.value}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Renders grid */}
        <div className="mb-6">
          <p className="text-primary tracking-[0.3em] text-xs uppercase font-sans mb-8">Renders & Documentación</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-primary/10" ref={ref}>
            {placeholders.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="bg-background aspect-[4/3] flex flex-col items-center justify-center gap-3 group hover:bg-card hover:border-primary/20 transition-all duration-400 border border-transparent cursor-pointer p-4"
              >
                <div className="w-8 h-px bg-primary/25 group-hover:w-12 transition-all duration-300" />
                <p className="font-serif text-sm text-foreground/50 group-hover:text-foreground transition-colors duration-300 text-center">{item.label}</p>
                <p className="font-sans text-xs text-foreground/25 tracking-widest uppercase group-hover:text-primary/50 transition-colors duration-300 text-center">{item.sub}</p>
                <div className="w-8 h-px bg-primary/25 group-hover:w-12 transition-all duration-300" />
              </motion.div>
            ))}
          </div>
          <p className="font-sans text-xs text-foreground/20 text-center mt-4">
            Imágenes y renders de carácter ilustrativo. Material en actualización.
          </p>
        </div>
      </section>

      {/* Tipologías */}
      <section className="py-20 md:py-24 px-6 md:px-12" style={{ background: "hsl(30 15% 4%)" }}>
        <div className="max-w-6xl mx-auto">
          <p className="text-primary tracking-[0.3em] text-xs uppercase font-sans mb-8">Tipologías</p>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-12">
            Espacios disponibles
          </h2>
          <div className="grid md:grid-cols-3 gap-px bg-primary/10">
            {tipologias.map((t, i) => (
              <motion.div
                key={t.tipo}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-background p-10 md:p-12"
              >
                <div className="h-32 border border-primary/10 flex items-center justify-center mb-8">
                  <span className="font-sans text-xs text-foreground/20 tracking-widest uppercase">Plano</span>
                </div>
                <h3 className="font-serif text-xl text-foreground mb-2">{t.tipo}</h3>
                <p className="font-sans text-xs text-primary tracking-[0.2em] uppercase mb-4">{t.area}</p>
                <p className="font-sans text-sm text-foreground/50 leading-relaxed">{t.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Agenda una visita a Edison 58"
        subtitle="Conoce los espacios disponibles, condiciones de adquisición y el proyecto completo de la mano de nuestros asesores."
      />
    </main>
  );
}
