import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function Hours() {
  return (
    <section id="contacto" className="py-32 bg-[#1A1614]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Hours */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-px bg-[#E8005A]" />
              <span className="text-xs uppercase tracking-[0.4em] text-[#E8005A]">Horario</span>
            </div>

            <h2
              className="text-4xl md:text-5xl font-bold text-[#F5F0EB] mb-10"
              style={{ fontFamily: "'Bodoni Moda', serif" }}
            >
              Encuéntranos
            </h2>

            <div className="space-y-3 mb-10">
              {siteConfig.hours.map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className={`flex justify-between items-center py-3 border-b border-white/8 group ${
                    h.hours === 'Cerrado' ? 'opacity-50' : ''
                  }`}
                >
                  <span className="text-[#A09590] group-hover:text-[#F5F0EB] transition-colors duration-300 font-medium">
                    {h.day}
                  </span>
                  <span className={`text-sm font-semibold tracking-wide ${
                    h.hours === 'Cerrado'
                      ? 'text-[#A09590]/60'
                      : h.hours.includes('confirmar')
                      ? 'text-[#FF7A1A]'
                      : 'text-[#F5F0EB]'
                  }`}>
                    {h.hours}
                  </span>
                </motion.div>
              ))}
            </div>

            <p className="text-xs text-[#A09590] italic">
              * Horario en actualización. Contáctanos para confirmar disponibilidad.
            </p>
          </motion.div>

          {/* Location + contact */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-px bg-[#FF7A1A]" />
              <span className="text-xs uppercase tracking-[0.4em] text-[#FF7A1A]">Ubicación</span>
            </div>

            <h2
              className="text-4xl md:text-5xl font-bold text-[#F5F0EB] mb-10"
              style={{ fontFamily: "'Bodoni Moda', serif" }}
            >
              Visítanos
            </h2>

            {/* Address card */}
            <div className="bg-white/5 border border-white/10 p-8 mb-8 hover:border-[#E8005A]/30 transition-colors duration-300">
              <div className="flex gap-4 mb-6">
                <div className="w-10 h-10 bg-[#E8005A]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-5 h-5 text-[#E8005A]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                </div>
                <div>
                  <p className="text-[#F5F0EB] font-semibold mb-1">Terraza de Premier Plaza</p>
                  <p className="text-[#A09590] text-sm">Panamá, Provincia de Panamá</p>
                  <p className="text-[#A09590] text-sm">Ciudad de Panamá</p>
                </div>
              </div>

              <div className="flex gap-4 mb-6">
                <div className="w-10 h-10 bg-[#E8005A]/20 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-[#E8005A]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                  </svg>
                </div>
                <div>
                  <p className="text-[#F5F0EB] font-semibold mb-1">Teléfono / WhatsApp</p>
                  <a href="tel:+50762525400" className="text-[#A09590] hover:text-[#E8005A] text-sm transition-colors duration-300">
                    6252-5400
                  </a>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-[#25D366] hover:bg-[#20BD5A] p-5 transition-all duration-300 group hover:shadow-xl hover:shadow-[#25D366]/20"
            >
              <svg className="w-8 h-8 fill-white flex-shrink-0" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              <div>
                <p className="text-white font-bold text-base">Escríbenos por WhatsApp</p>
                <p className="text-white/80 text-sm">Respondemos rápido · 6252-5400</p>
              </div>
              <svg className="w-5 h-5 text-white ml-auto group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
