import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

const highlights = [
  "Bodas y ceremonias",
  "Eventos corporativos",
  "Quinceañeras y cumpleaños",
  "Baby & bridal showers",
  "Graduaciones y galas",
  "Pop-ups y activaciones de marca",
]

export default function Catering() {
  return (
    <section
      id="catering"
      className="relative overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Full-width background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1920&q=80')`,
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D]/95 via-[#0D0D0D]/80 to-[#0D0D0D]/60" />

      {/* Decorative top/bottom lines */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#FF7A1A]/50 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#E8005A]/50 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-px bg-[#FF7A1A]" />
                <span className="text-xs uppercase tracking-[0.4em] text-[#FF7A1A]">Catering & Eventos</span>
              </div>

              <h2
                className="text-5xl md:text-6xl font-bold leading-tight text-[#F5F0EB] mb-8"
                style={{ fontFamily: "'Bodoni Moda', serif" }}
              >
                Tu evento,
                <br />
                <em className="not-italic text-transparent bg-clip-text"
                  style={{ backgroundImage: 'linear-gradient(135deg, #FF7A1A, #E8005A)' }}>
                  nuestra pasión.
                </em>
              </h2>

              <p className="text-[#A09590] text-lg leading-relaxed mb-8">
                Llevamos el universo artesanal de Deleitart' directamente a tu evento. Diseñamos
                estaciones de paletas únicas, adaptadas al estilo y tema de tu celebración.
              </p>

              <p className="text-[#A09590] text-lg leading-relaxed mb-10">
                Nuestro servicio de catering incluye montaje, presentación personalizada y atención
                al detalle que convierte cada momento en una experiencia que los invitados recordarán.
              </p>

              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#FF7A1A] hover:bg-[#FF9A40] text-[#0D0D0D] font-bold uppercase tracking-wider text-sm px-10 py-4 transition-all duration-300 hover:shadow-2xl hover:shadow-[#FF7A1A]/30 hover:-translate-y-0.5"
              >
                Cotizar mi evento
                <span>→</span>
              </a>
            </motion.div>
          </div>

          {/* Highlights list */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h3
                className="text-2xl font-bold text-[#F5F0EB] mb-8"
                style={{ fontFamily: "'Bodoni Moda', serif" }}
              >
                Atendemos todo tipo de eventos
              </h3>

              <ul className="space-y-4">
                {highlights.map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.07 }}
                    className="flex items-center gap-4 group"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#E8005A] flex-shrink-0 group-hover:scale-150 transition-transform duration-300" />
                    <span className="text-[#A09590] group-hover:text-[#F5F0EB] transition-colors duration-300 text-lg">
                      {item}
                    </span>
                  </motion.li>
                ))}
              </ul>

              {/* Quote */}
              <div className="mt-10 pl-6 border-l-2 border-[#E8005A]">
                <p className="text-[#F5F0EB] italic text-lg leading-relaxed" style={{ fontFamily: "'Bodoni Moda', serif" }}>
                  "Convertimos tu celebración en una experiencia que deleita todos los sentidos."
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
