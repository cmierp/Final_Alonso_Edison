import PageHeader from "@/components/PageHeader";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { MessageCircle, Mail, Phone, MapPin } from "lucide-react";

const WHATSAPP_NUMBER = "5215512345678";
const EMAIL = "contacto@edison58.mx";

const formSchema = z.object({
  nombre: z.string().min(2, "Por favor ingresa tu nombre completo"),
  telefono: z.string().min(10, "Ingresa un número de teléfono válido"),
  correo: z.string().email("Ingresa un correo electrónico válido"),
  mensaje: z.string().optional(),
  interes: z.string().min(1, "Selecciona tu área de interés"),
});

type FormValues = z.infer<typeof formSchema>;

export default function ContactoPage() {
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { nombre: "", telefono: "", correo: "", mensaje: "", interes: "" },
  });

  const onSubmit = (data: FormValues) => {
    console.log("Form submitted:", data);
    toast({
      title: "Solicitud enviada",
      description: "Un asesor se pondrá en contacto contigo a la brevedad. Gracias por tu interés en Edison 58.",
    });
    form.reset();
  };

  return (
    <main>
      <PageHeader
        label="Contacto"
        title="Habla con"
        titleAccent="un asesor"
        subtitle="Déjanos tus datos y te compartiremos toda la información del proyecto: tipologías, condiciones de adquisición y agenda de visitas."
      />

      <section className="py-20 md:py-28 px-6 md:px-12 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20">
          {/* Left: info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-primary tracking-[0.3em] text-xs uppercase font-sans mb-8">Información de Contacto</p>

            <div className="space-y-6 mb-12">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hola%2C%20me%20interesa%20conocer%20m%C3%A1s%20sobre%20Edison%2058`}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-whatsapp-contacto"
                className="flex items-start gap-5 group"
              >
                <div className="w-12 h-12 border border-primary/20 flex items-center justify-center flex-shrink-0 group-hover:border-primary transition-colors duration-300">
                  <MessageCircle size={18} className="text-primary/55 group-hover:text-primary transition-colors duration-300" strokeWidth={1} />
                </div>
                <div>
                  <p className="font-sans text-xs text-foreground/30 tracking-widest uppercase mb-1">WhatsApp</p>
                  <p className="font-sans text-sm text-foreground/70 group-hover:text-primary transition-colors duration-300">+52 55 1234 5678</p>
                  <p className="font-sans text-xs text-foreground/30 mt-0.5">Respuesta rápida — L a S, 9am–7pm</p>
                </div>
              </a>

              <a
                href={`mailto:${EMAIL}`}
                data-testid="link-email-contacto"
                className="flex items-start gap-5 group"
              >
                <div className="w-12 h-12 border border-primary/20 flex items-center justify-center flex-shrink-0 group-hover:border-primary transition-colors duration-300">
                  <Mail size={18} className="text-primary/55 group-hover:text-primary transition-colors duration-300" strokeWidth={1} />
                </div>
                <div>
                  <p className="font-sans text-xs text-foreground/30 tracking-widest uppercase mb-1">Correo</p>
                  <p className="font-sans text-sm text-foreground/70 group-hover:text-primary transition-colors duration-300">{EMAIL}</p>
                </div>
              </a>

              <div className="flex items-start gap-5">
                <div className="w-12 h-12 border border-primary/20 flex items-center justify-center flex-shrink-0">
                  <Phone size={18} className="text-primary/55" strokeWidth={1} />
                </div>
                <div>
                  <p className="font-sans text-xs text-foreground/30 tracking-widest uppercase mb-1">Teléfono</p>
                  <p className="font-sans text-sm text-foreground/70">+52 55 1234 5678</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-12 h-12 border border-primary/20 flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} className="text-primary/55" strokeWidth={1} />
                </div>
                <div>
                  <p className="font-sans text-xs text-foreground/30 tracking-widest uppercase mb-1">Ubicación</p>
                  <p className="font-sans text-sm text-foreground/70">Calle Edison 58, Colonia Tabacalera</p>
                  <p className="font-sans text-xs text-foreground/35 mt-0.5">Alcaldía Cuauhtémoc, CDMX · C.P. 06030</p>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hola%2C%20me%20interesa%20conocer%20m%C3%A1s%20sobre%20Edison%2058`}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="button-whatsapp-cta"
              className="flex items-center justify-center gap-3 w-full py-4 bg-primary text-primary-foreground font-sans text-sm tracking-[0.2em] uppercase hover:bg-primary/90 transition-colors duration-300 mb-4"
              style={{ boxShadow: "0 0 30px hsl(39 46% 61% / 0.2)" }}
            >
              <MessageCircle size={18} strokeWidth={1.5} />
              Escribir por WhatsApp
            </a>

            <div className="border border-primary/10 p-6">
              <p className="font-sans text-xs text-foreground/30 leading-relaxed">
                Nuestro equipo de asesores está disponible para acompañarte en cada paso del proceso, desde la primera consulta hasta la firma. El primer contacto es sin compromiso.
              </p>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="bg-card border border-primary/15 p-8 md:p-12"
          >
            <p className="font-serif text-xl text-foreground mb-8">Envíanos tu información</p>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                <FormField
                  control={form.control}
                  name="nombre"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-sans text-xs tracking-[0.2em] uppercase text-foreground/45">Nombre completo</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          data-testid="input-nombre"
                          placeholder="Tu nombre"
                          className="bg-background border-primary/20 focus:border-primary text-foreground placeholder:text-foreground/20 rounded-none"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="telefono"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-sans text-xs tracking-[0.2em] uppercase text-foreground/45">Teléfono</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            data-testid="input-telefono"
                            placeholder="+52 55 ..."
                            className="bg-background border-primary/20 focus:border-primary text-foreground placeholder:text-foreground/20 rounded-none"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="correo"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-sans text-xs tracking-[0.2em] uppercase text-foreground/45">Correo</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            data-testid="input-correo"
                            type="email"
                            placeholder="tu@correo.com"
                            className="bg-background border-primary/20 focus:border-primary text-foreground placeholder:text-foreground/20 rounded-none"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="interes"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-sans text-xs tracking-[0.2em] uppercase text-foreground/45">Me interesa</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger
                            data-testid="select-interes"
                            className="bg-background border-primary/20 focus:border-primary text-foreground rounded-none"
                          >
                            <SelectValue placeholder="Selecciona una opción" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="bg-card border-primary/20 rounded-none">
                          <SelectItem value="comprar">Comprar</SelectItem>
                          <SelectItem value="invertir">Invertir</SelectItem>
                          <SelectItem value="informacion">Recibir información</SelectItem>
                          <SelectItem value="cita">Agendar una cita</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="mensaje"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-sans text-xs tracking-[0.2em] uppercase text-foreground/45">Mensaje (opcional)</FormLabel>
                      <FormControl>
                        <Textarea
                          {...field}
                          data-testid="input-mensaje"
                          placeholder="Cuéntanos más sobre tu interés..."
                          rows={3}
                          className="bg-background border-primary/20 focus:border-primary text-foreground placeholder:text-foreground/20 rounded-none resize-none"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <button
                  type="submit"
                  data-testid="button-submit-contacto"
                  className="w-full py-4 bg-primary text-primary-foreground font-sans text-sm tracking-[0.2em] uppercase hover:bg-primary/90 transition-colors duration-300 font-medium"
                >
                  Enviar Solicitud
                </button>
              </form>
            </Form>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
