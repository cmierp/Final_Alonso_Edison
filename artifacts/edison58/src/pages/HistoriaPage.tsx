import PageHeader from "@/components/PageHeader";
import CTABanner from "@/components/CTABanner";
import { motion } from "framer-motion";

const obras = [
  {
    name: "Palacio Frontón México",
    subtitle: "Cesta Punta Jai Alai · Tabacalera, CDMX",
    year: "1929",
    desc: "Una de las obras más representativas del Art Déco en la Ciudad de México. Declarada patrimonio arquitectónico de la nación, el Frontón México es un testimonio del esplendor visual de la época y de la maestría de Kunhardt & Capilla para articular escala, geometría y ornamento en un solo edificio monumental.",
    highlight: false,
  },
  {
    name: "Casa O'Hea",
    subtitle: "Av. Paseo de la Reforma 346 · CDMX",
    year: "c. 1930",
    desc: "Residencia neogótica civil que ejemplifica la versatilidad y profundidad del lenguaje arquitectónico de Kunhardt & Capilla. La Casa O'Hea fusiona estilos con una sofisticación que refleja el gusto y las aspiraciones de la burguesía mexicana del siglo XX.",
    highlight: false,
  },
  {
    name: "Edificio Edison 58",
    subtitle: "Colonia Tabacalera · CDMX",
    year: "Catalogado",
    desc: "Joya arquitectónica en el corazón de la Tabacalera. Hoy en proceso de transformación con visión contemporánea, Edison 58 preserva la esencia histórica que lo define mientras se prepara para una nueva etapa como espacio habitacional de alto valor patrimonial.",
    highlight: true,
  },
];

export default function HistoriaPage() {
  return (
    <main>
      <PageHeader
        label="Arquitectura e Historia"
        title="El legado detrás"
        titleAccent="de Edison 58"
        subtitle="Un edificio es mucho más que sus muros. Es la suma de las decisiones de quienes lo concibieron, el tiempo que lo ha habitado y el espíritu que lo define."
      />

      {/* Arquitectos */}
      <section className="py-20 md:py-28 px-6 md:px-12 max-w-6xl mx-auto">
        <div className="border border-primary/20 p-10 md:p-16 mb-20 relative">
          <div className="absolute top-0 left-10 -translate-y-1/2">
            <span className="bg-background px-4 text-primary text-xs tracking-[0.3em] uppercase font-sans">Los Arquitectos</span>
          </div>
          <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
            <div>
              <p className="font-sans text-xs text-primary tracking-[0.3em] uppercase mb-6">Siglos XIX – XX · México</p>
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6 leading-tight">
                Teodoro Kunhardt<br />
                <span className="text-primary">&amp; Joaquín Capilla</span>
              </h2>
              <p className="font-sans text-sm text-foreground/55 leading-relaxed mb-6">
                Maestros de la arquitectura mexicana, Teodoro Kunhardt y Joaquín Capilla son los autores de algunas de las obras más significativas del Art Déco y el Neogótico Civil en México durante los siglos XIX y XX.
              </p>
              <p className="font-sans text-sm text-foreground/55 leading-relaxed">
                Su trabajo define el carácter visual e histórico del México urbano moderno. Cada uno de sus edificios es un documento arquitectónico vivo que comunica la cultura, los valores estéticos y las aspiraciones de su época.
              </p>
            </div>
            <div className="space-y-6">
              <div
                className="h-64 border border-primary/15 flex items-center justify-center"
                style={{ background: "hsl(30 15% 7%)" }}
              >
                <div className="text-center p-6">
                  <p className="font-sans text-xs text-foreground/20 tracking-widest uppercase mb-2">Retrato / Archivo</p>
                  <p className="font-serif text-sm text-foreground/10">Imagen histórica</p>
                </div>
              </div>
              <div className="border border-primary/30 px-6 py-4 flex items-center gap-4">
                <div className="w-2 h-2 bg-primary flex-shrink-0" />
                <p className="font-sans text-xs text-primary tracking-[0.15em] leading-relaxed">
                  Catalogados por el INBA e INAH como Patrimonio Histórico Arquitectónico de México
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Obras */}
        <p className="text-primary tracking-[0.3em] text-xs uppercase font-sans mb-10">Obras Destacadas</p>
        <div className="space-y-px">
          {obras.map((obra, i) => (
            <motion.div
              key={obra.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className={`flex flex-col md:flex-row gap-6 md:gap-12 p-8 md:p-12 border-l-2 ${obra.highlight ? "border-primary bg-primary/5" : "border-primary/20 bg-card hover:bg-card/80"} transition-colors duration-400`}
            >
              {/* Year */}
              <div className="md:w-36 flex-shrink-0">
                <span className={`font-serif text-4xl md:text-5xl font-light ${obra.highlight ? "text-primary" : "text-primary/40"}`}>
                  {obra.year}
                </span>
              </div>

              {/* Image placeholder */}
              <div className="md:w-56 flex-shrink-0">
                <div
                  className={`h-36 md:h-full border flex items-center justify-center ${obra.highlight ? "border-primary/30 bg-primary/5" : "border-primary/10 bg-background/50"}`}
                >
                  <div className="text-center p-4">
                    <p className="font-sans text-xs text-foreground/20 tracking-widest uppercase mb-1">Imagen</p>
                    <p className="font-sans text-xs text-foreground/10">Archivo Histórico</p>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3 className="font-serif text-2xl md:text-3xl text-foreground mb-1">{obra.name}</h3>
                <p className="font-sans text-xs text-primary tracking-[0.2em] uppercase mb-5">{obra.subtitle}</p>
                <p className="font-sans text-sm text-foreground/55 leading-relaxed">{obra.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Art Déco context */}
      <section className="py-20 md:py-24 px-6 md:px-12" style={{ background: "hsl(30 15% 4%)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
            <div>
              <p className="text-primary tracking-[0.3em] text-xs uppercase font-sans mb-6">Contexto</p>
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6 leading-tight">
                El Art Déco en<br />
                <span className="text-primary">la Ciudad de México</span>
              </h2>
              <p className="font-sans text-sm text-foreground/55 leading-relaxed mb-5">
                El Art Déco llegó a México en los años veinte del siglo pasado, de la mano de una generación de arquitectos que habían estudiado en Europa y traían consigo una visión nueva de la modernidad. La Ciudad de México se convirtió en el escenario privilegiado para esta expresión de elegancia geométrica y lujo sobrio.
              </p>
              <p className="font-sans text-sm text-foreground/55 leading-relaxed mb-5">
                La Colonia Tabacalera fue uno de los barrios favoritos de esta arquitectura. Sus calles conservan hasta hoy una concentración notable de edificios Art Déco que hacen de este barrio un referente del patrimonio urbano de la CDMX.
              </p>
              <p className="font-sans text-sm text-foreground/55 leading-relaxed">
                Edison 58 no es un edificio del pasado que se conserva. Es un edificio del pasado que se activa para el futuro.
              </p>
            </div>
            <div
              className="h-80 md:h-96 border border-primary/15 flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, hsl(30 15% 8%), hsl(39 20% 10%))" }}
            >
              <div className="text-center p-8">
                <svg width="60" height="60" viewBox="0 0 60 60" fill="none" className="mx-auto mb-4 opacity-20">
                  <rect x="20" y="20" width="20" height="20" transform="rotate(45 30 30)" stroke="hsl(39 46% 61%)" strokeWidth="1" fill="none"/>
                  <rect x="10" y="10" width="40" height="40" transform="rotate(45 30 30)" stroke="hsl(39 46% 61%)" strokeWidth="0.5" fill="none"/>
                </svg>
                <p className="font-sans text-xs text-foreground/15 tracking-widest uppercase">Imagen / Archivo Histórico</p>
                <p className="font-serif text-sm text-foreground/8 mt-2">Colonia Tabacalera, CDMX</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Habita historia. Invierte en legado."
        subtitle="Conoce Edison 58 y descubre cómo un edificio con décadas de historia puede ser la inversión más inteligente de tu vida."
      />
    </main>
  );
}
