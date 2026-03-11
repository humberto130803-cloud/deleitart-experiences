import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { siteConfig } from '../siteConfig'

function FAQItem({ q, a, index }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className="border-b border-white/10"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-6 text-left group"
      >
        <span
          className={`text-base md:text-lg font-medium pr-4 transition-colors duration-300 ${
            open ? 'text-[#E8005A]' : 'text-[#F5F0EB] group-hover:text-[#E8005A]'
          }`}
        >
          {q}
        </span>
        <span
          className={`flex-shrink-0 w-8 h-8 border flex items-center justify-center transition-all duration-300 ${
            open
              ? 'border-[#E8005A] bg-[#E8005A] text-white rotate-45'
              : 'border-white/20 text-[#A09590] group-hover:border-[#E8005A] group-hover:text-[#E8005A]'
          }`}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-[#A09590] leading-relaxed text-sm md:text-base pr-12">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  return (
    <section className="py-32 bg-[#0D0D0D]">
      <div className="max-w-3xl mx-auto px-6">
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
            <span className="text-xs uppercase tracking-[0.4em] text-[#E8005A]">Preguntas</span>
            <span className="w-12 h-px bg-[#E8005A]" />
          </div>
          <h2
            className="text-5xl md:text-6xl font-bold text-[#F5F0EB]"
            style={{ fontFamily: "'Bodoni Moda', serif" }}
          >
            Preguntas
            <br />
            <em className="not-italic text-transparent bg-clip-text"
              style={{ backgroundImage: 'linear-gradient(135deg, #E8005A, #FF7A1A)' }}>
              frecuentes
            </em>
          </h2>
        </motion.div>

        {/* FAQ list */}
        <div>
          {siteConfig.faqs.map((faq, i) => (
            <FAQItem key={i} q={faq.q} a={faq.a} index={i} />
          ))}
        </div>

        {/* Still have questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-14 bg-white/5 border border-white/10 p-8"
        >
          <p className="text-[#A09590] mb-2">¿Tienes otra pregunta?</p>
          <p className="text-[#F5F0EB] font-semibold mb-6">Escríbenos directamente por WhatsApp</p>
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#E8005A] hover:text-[#FF2E7A] font-semibold text-sm uppercase tracking-wider transition-colors duration-300"
          >
            Contactar ahora
            <span>→</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
