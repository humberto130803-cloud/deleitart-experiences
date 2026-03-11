import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function Gallery() {
  return (
    <section id="galeria" className="py-32 bg-[#1A1614]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="w-12 h-px bg-[#E8005A]" />
            <span className="text-xs uppercase tracking-[0.4em] text-[#E8005A]">Momentos</span>
            <span className="w-12 h-px bg-[#E8005A]" />
          </div>
          <h2
            className="text-5xl md:text-6xl font-bold text-[#F5F0EB]"
            style={{ fontFamily: "'Bodoni Moda', serif" }}
          >
            Galería de
            <br />
            <em className="not-italic text-transparent bg-clip-text"
              style={{ backgroundImage: 'linear-gradient(135deg, #E8005A, #FF7A1A)' }}>
              Experiencias
            </em>
          </h2>
        </motion.div>

        {/* Gallery grid — masonry-like layout */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {siteConfig.gallery.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`group relative overflow-hidden isolate ${i === 0 ? 'md:row-span-2' : ''}`}
              style={{
                WebkitTransform: 'translateZ(0)',
                aspectRatio: i === 0 ? 'auto' : '4/3',
                minHeight: i === 0 ? '400px' : '200px',
              }}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

              {/* Hover caption */}
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
                <p className="text-sm text-[#F5F0EB] font-medium">{item.alt}</p>
                <div className="w-6 h-0.5 bg-[#E8005A] mt-1" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-14"
        >
          <p className="text-[#A09590] text-lg mb-6">
            ¿Quieres ver Deleitart' en tu próximo evento?
          </p>
          <a
            href="https://wa.me/50762525400?text=Hola%2C%20me%20interesa%20conocer%20m%C3%A1s%20sobre%20sus%20paletas%20y%20servicios%20de%20catering."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#E8005A] hover:bg-[#FF2E7A] text-white font-bold uppercase tracking-wider text-sm px-10 py-4 transition-all duration-300 hover:shadow-xl hover:shadow-[#E8005A]/30"
          >
            Reservar experiencia
          </a>
        </motion.div>
      </div>
    </section>
  )
}
