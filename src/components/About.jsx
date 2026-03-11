import { motion } from 'framer-motion'

export default function About() {
  const values = [
    { icon: "🎨", title: "Arte", desc: "Cada paleta es una creación única, pensada con estética y precisión." },
    { icon: "🌺", title: "Calidad", desc: "Ingredientes seleccionados, técnicas artesanales y cuidado en cada detalle." },
    { icon: "✨", title: "Experiencia", desc: "No vendemos un producto; creamos un momento que perdura en la memoria." },
    { icon: "🌴", title: "Panamá", desc: "Inspirados en los sabores tropicales y la calidez de nuestra tierra." },
  ]

  return (
    <section id="nosotros" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1444021465936-c6ca81d39b84?auto=format&fit=crop&w=1920&q=80')`,
        }}
      />
      <div className="absolute inset-0 bg-[#0D0D0D]/88" />

      {/* Accent lines */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#E8005A]/50 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#FF7A1A]/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text column */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-px bg-[#E8005A]" />
                <span className="text-xs uppercase tracking-[0.4em] text-[#E8005A]">Nuestra historia</span>
              </div>

              <h2
                className="text-5xl md:text-6xl font-bold leading-tight text-[#F5F0EB] mb-8"
                style={{ fontFamily: "'Bodoni Moda', serif" }}
              >
                ¿Qué es
                <br />
                <em className="not-italic text-transparent bg-clip-text"
                  style={{ backgroundImage: 'linear-gradient(135deg, #E8005A, #FF7A1A)' }}>
                  Deleitart'?
                </em>
              </h2>

              <p className="text-[#A09590] text-lg leading-relaxed mb-6">
                El nombre lo dice todo: <strong className="text-[#F5F0EB]">deleitar</strong> con el
                {' '}<strong className="text-[#F5F0EB]">arte</strong>. Somos una paletería artesanal gourmet
                ubicada en la Terraza de Premier Plaza, en el corazón de Ciudad de Panamá.
              </p>

              <p className="text-[#A09590] text-lg leading-relaxed mb-6">
                Nacimos con la convicción de que un helado en paleta puede ser mucho más que un dulce.
                Puede ser una experiencia sensorial, una obra de arte comestible, un recuerdo de
                celebración que no se olvida.
              </p>

              <p className="text-[#A09590] text-lg leading-relaxed mb-10">
                Desde nuestro espacio premium en Premier Plaza, llevamos paletas artesanales y
                experiencias de catering a los eventos más especiales de Panamá.
              </p>

              <a
                href="https://wa.me/50762525400?text=Hola%2C%20me%20interesa%20conocer%20m%C3%A1s%20sobre%20sus%20paletas%20y%20servicios%20de%20catering."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#E8005A] hover:text-[#FF2E7A] font-semibold uppercase tracking-wider text-sm transition-colors duration-300 group"
              >
                Conocer más
                <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
              </a>
            </motion.div>
          </div>

          {/* Values grid */}
          <div className="grid grid-cols-2 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white/5 border border-white/10 p-6 hover:border-[#E8005A]/40 hover:bg-white/8 transition-all duration-300 group"
              >
                <span className="text-3xl mb-4 block">{v.icon}</span>
                <h3
                  className="text-lg font-bold text-[#F5F0EB] mb-2 group-hover:text-[#E8005A] transition-colors duration-300"
                  style={{ fontFamily: "'Bodoni Moda', serif" }}
                >
                  {v.title}
                </h3>
                <p className="text-sm text-[#A09590] leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
