import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function Services() {
  return (
    <section id="servicios" className="py-32 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="w-12 h-px bg-[#E8005A]" />
            <span className="text-xs uppercase tracking-[0.4em] text-[#E8005A]">Lo que ofrecemos</span>
            <span className="w-12 h-px bg-[#E8005A]" />
          </div>
          <h2
            className="text-5xl md:text-6xl font-bold text-[#F5F0EB] leading-tight"
            style={{ fontFamily: "'Bodoni Moda', serif" }}
          >
            Nuestros
            <br />
            <em className="not-italic text-transparent bg-clip-text"
              style={{ backgroundImage: 'linear-gradient(135deg, #E8005A, #FF7A1A)' }}>
              Servicios
            </em>
          </h2>
          <p className="text-[#A09590] text-lg mt-6 max-w-xl mx-auto">
            De la tienda al evento, llevamos el arte artesanal a cada momento que merece ser celebrado.
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative overflow-hidden isolate"
              style={{ WebkitTransform: 'translateZ(0)' }}
            >
              {/* Image background */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url('${service.image}')` }}
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/70 to-[#0D0D0D]/20" />

              {/* Hover magenta overlay */}
              <div className="absolute inset-0 bg-[#E8005A]/0 group-hover:bg-[#E8005A]/10 transition-all duration-500" />

              {/* Content */}
              <div className="relative z-10 p-8 min-h-72 flex flex-col justify-end">
                {/* Icon */}
                <span className="text-3xl mb-4 block">{service.icon}</span>

                <h3
                  className="text-2xl font-bold text-[#F5F0EB] mb-3 group-hover:text-[#FF7A1A] transition-colors duration-300"
                  style={{ fontFamily: "'Bodoni Moda', serif" }}
                >
                  {service.title}
                </h3>

                {/* Description - shows on hover */}
                <p className="text-sm text-[#A09590] leading-relaxed opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-400">
                  {service.description}
                </p>

                {/* Accent line */}
                <div className="w-8 h-0.5 bg-[#E8005A] mt-4 group-hover:w-16 transition-all duration-400" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-16"
        >
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 border border-[#E8005A] text-[#E8005A] hover:bg-[#E8005A] hover:text-white font-semibold uppercase tracking-wider text-sm px-10 py-4 transition-all duration-300"
          >
            Consultar disponibilidad
            <span>→</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
