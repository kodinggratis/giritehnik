'use client'

export default function Footer() {
  return (
    <footer className="bg-foreground text-white py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-3">
            <h3 className="text-2xl font-bold">Giri Tehnik</h3>
            <p className="text-white/70 text-sm leading-relaxed">
              Service elektronik panggilan terpercaya di Bali. Teknisi profesional, transparan, dan bergaransi.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Layanan</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><a href="#services" className="hover:text-white transition">Service AC</a></li>
              <li><a href="#services" className="hover:text-white transition">Perbaikan Kulkas</a></li>
              <li><a href="#services" className="hover:text-white transition">Reparasi Mesin Cuci</a></li>
              <li><a href="#services" className="hover:text-white transition">Service Kompor Gas</a></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Kontak</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><a href="tel:+6281999300587" className="hover:text-white transition">0819-9930-0587</a></li>
              <li><a href="https://wa.me/6281999300587" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Chat WhatsApp</a></li>
              <li>Denpasar, Bali</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between text-sm text-white/60">
          <p>&copy; 2024 Giri Tehnik. Semua hak cipta dilindungi.</p>
          <div className="flex gap-6 mt-4 md:mt-0 text-sm">
            <a href="#" className="hover:text-white transition">Privasi</a>
            <a href="#" className="hover:text-white transition">Syarat</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
