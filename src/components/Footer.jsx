import { siteConfig } from '../siteConfig'

export default function Footer() {
  return (
    <footer className="bg-[#0D0D0D] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="mb-6">
              <div
                className="text-2xl font-bold text-[#F5F0EB]"
                style={{ fontFamily: "'Bodoni Moda', serif" }}
              >
                Deleitart'
              </div>
              <div className="text-xs uppercase tracking-[0.3em] text-[#A09590] mt-1">Experiences</div>
            </div>
            <p className="text-[#A09590] text-sm leading-relaxed mb-6">
              Paletería artesanal gourmet y catering para eventos exclusivos en Ciudad de Panamá.
              El arte en cada paleta.
            </p>
            {/* Accent line */}
            <div className="flex items-center gap-2">
              <div className="w-4 h-0.5 bg-[#E8005A]" />
              <div className="w-2 h-0.5 bg-[#FF7A1A]" />
              <div className="w-1 h-0.5 bg-[#FF7A1A]/50" />
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-[#F5F0EB] font-semibold uppercase tracking-widest text-xs mb-6">
              Navegación
            </h4>
            <ul className="space-y-3">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#A09590] hover:text-[#E8005A] text-sm transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[#F5F0EB] font-semibold uppercase tracking-widest text-xs mb-6">
              Contacto
            </h4>
            <div className="space-y-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#A09590] mb-1">Dirección</p>
                <p className="text-[#F5F0EB] text-sm">Terraza de Premier Plaza</p>
                <p className="text-[#A09590] text-sm">Ciudad de Panamá</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-[#A09590] mb-1">Teléfono</p>
                <a href="tel:+50762525400" className="text-[#F5F0EB] hover:text-[#E8005A] text-sm transition-colors duration-300">
                  6252-5400
                </a>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-[#A09590] mb-2">WhatsApp</p>
                <a
                  href={siteConfig.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/30 text-[#25D366] text-sm px-4 py-2 transition-all duration-300"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Escribir mensaje
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#A09590] text-xs">
            © {new Date().getFullYear()} Deleitart' Experiences | Paletería y Catering. Todos los derechos reservados.
          </p>
          <p className="text-[#A09590] text-xs">
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E8005A] hover:text-[#FF2E7A] transition-colors duration-300"
            >
              Axiom Software &amp; AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
