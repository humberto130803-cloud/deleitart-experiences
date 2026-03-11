import { motion } from 'framer-motion'

const placeholderReviews = [
  {
    name: "Ana M.",
    text: "Una experiencia increíble. Las paletas son una obra de arte y el sabor supera cualquier expectativa. ¡Las recomiendo 100%!",
    stars: 5,
  },
  {
    name: "Carlos R.",
    text: "Contratamos el servicio de catering para nuestra boda y fue simplemente perfecto. Los invitados quedaron fascinados.",
    stars: 5,
  },
  {
    name: "Mariela S.",
    text: "Las paletas personalizadas para el cumpleaños de mi hija fueron el detalle más especial de la fiesta. ¡Volvemos pronto!",
    stars: 5,
  },
]

export default function Reviews() {
  return (
    <section className="py-32 bg-[#0D0D0D] relative overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, #E8005A 1px, transparent 1px), radial-gradient(circle at 80% 50%, #FF7A1A 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#E8005A]/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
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
            <span className="text-xs uppercase tracking-[0.4em] text-[#E8005A]">Testimonios</span>
            <span className="w-12 h-px bg-[#E8005A]" />
          </div>
          <h2
            className="text-5xl md:text-6xl font-bold text-[#F5F0EB]"
            style={{ fontFamily: "'Bodoni Moda', serif" }}
          >
            Lo que dicen
            <br />
            <em className="not-italic text-transparent bg-clip-text"
              style={{ backgroundImage: 'linear-gradient(135deg, #E8005A, #FF7A1A)' }}>
              nuestros clientes
            </em>
          </h2>
          <p className="text-[#A09590] mt-4 text-sm italic">
            * Pronto encontrarás aquí sus experiencias reales.
          </p>
        </motion.div>

        {/* Review cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {placeholderReviews.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="bg-white/5 border border-white/10 p-8 hover:border-[#E8005A]/30 hover:bg-white/8 transition-all duration-400 group"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: r.stars }).map((_, j) => (
                  <span key={j} className="text-[#FF7A1A] text-lg">★</span>
                ))}
              </div>

              {/* Quote icon */}
              <div
                className="text-5xl leading-none text-[#E8005A]/30 mb-3 group-hover:text-[#E8005A]/50 transition-colors duration-300"
                style={{ fontFamily: "'Bodoni Moda', serif" }}
              >
                "
              </div>

              <p className="text-[#A09590] text-base leading-relaxed mb-6 group-hover:text-[#F5F0EB]/70 transition-colors duration-300">
                {r.text}
              </p>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#E8005A] to-[#FF7A1A] flex items-center justify-center text-white text-sm font-bold">
                  {r.name[0]}
                </div>
                <span className="text-[#F5F0EB] font-semibold text-sm">{r.name}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Placeholder note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center text-[#A09590]/60 text-xs uppercase tracking-widest mt-10"
        >
          Nuestros clientes hablan por nosotros. ¡Sé el primero en dejar tu reseña!
        </motion.p>
      </div>
    </section>
  )
}
