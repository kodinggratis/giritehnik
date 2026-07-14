'use client'

import { Mail, Phone, Send } from 'lucide-react'
import { useState } from 'react'

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    appliance: '',
    problem: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const message = encodeURIComponent(
      `Halo Giri Tehnik, saya mau order Jasa Service Panggilan.\n\nNama: ${formData.name}\nNotelp: ${formData.phone}\nAlamat: ${formData.location}\nJenis Alat: ${formData.appliance}\nKeluhan: ${formData.problem}`
    )
    window.open(`https://wa.me/6281999300587?text=${message}`, '_blank')
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id='kontak' className="py-20 lg:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left - Info */}
          <div className="space-y-12">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">Ada Pertanyaan?</h2>
              <p className="text-lg text-foreground/60">
                Hubungi kami langsung atau isi formulir. Tim profesional kami siap membantu Anda dalam hitungan menit.
              </p>
            </div>

            {/* Contact Methods */}
            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <Phone className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground">Telepon</p>
                  <a href="tel:+6281999300587" className="text-accent hover:text-accent/80 font-medium">
                    0819-9930-0587
                  </a>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <svg className="w-5 h-5 text-accent mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.783 1.14L.855 2.677 3.1 9.694a9.861 9.861 0 001.469 5.383c3.119 5.359 9.291 7.445 14.861 5.378 5.571-2.066 9.106-7.66 8.654-13.16-.525-6.375-6.7-11.092-13.736-10.952z"/></svg>
                <div>
                  <p className="font-semibold text-foreground">WhatsApp</p>
                  <a href="https://wa.me/6281999300587" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent/80 font-medium">
                    Chat via WhatsApp
                  </a>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <Mail className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground">Email</p>
                  <a href="mailto:info@giritehnik.com" className="text-accent hover:text-accent/80 font-medium">
                    info@giritehnik.com
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Info */}
            <div className="bg-primary/5 rounded-xl p-6 border border-primary/10">
              <h3 className="font-bold text-primary mb-3">Kenapa Pilih Giri Tehnik?</h3>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>✓ Respons cepat dalam 15 menit</li>
                <li>✓ Teknisi terverifikasi dan profesional</li>
                <li>✓ Garansi resmi untuk setiap perbaikan</li>
                <li>✓ Transparansi harga dari awal</li>
                <li>✓ Suku cadang original bergaransi</li>
                <li>✓ Melayani 24 jam untuk keadaan darurat</li>
              </ul>
            </div>
          </div>

          {/* Right - Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <h3 className="text-2xl font-bold text-foreground">Pesan Sekarang</h3>

            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-2">
                Nama Lengkap
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-border rounded focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent"
                placeholder="Nama Anda"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-foreground mb-2">
                Nomor Telepon
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-border rounded focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent"
                placeholder="0819-XXXX-XXXX"
              />
            </div>

            <div>
              <label htmlFor="location" className="block text-sm font-semibold text-foreground mb-2">
                Alamat
              </label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-border rounded focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent"
                placeholder="Alamat lengkap"
              />
            </div>

            <div>
              <label htmlFor="appliance" className="block text-sm font-semibold text-foreground mb-2">
                Jenis Alat
              </label>
              <select
                id="appliance"
                name="appliance"
                value={formData.appliance}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-border rounded focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent"
              >
                <option value="">Pilih alat</option>
                <option value="AC">AC</option>
                <option value="Kulkas">Kulkas</option>
                <option value="Mesin Cuci">Mesin Cuci</option>
                <option value="Kompor Gas">Kompor Gas</option>
              </select>
            </div>

            <div>
              <label htmlFor="problem" className="block text-sm font-semibold text-foreground mb-2">
                Deskripsi Masalah
              </label>
              <textarea
                id="problem"
                name="problem"
                value={formData.problem}
                onChange={handleChange}
                required
                rows={4}
                className="w-full px-4 py-3 border border-border rounded focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent resize-none"
                placeholder="Jelaskan masalah Anda..."
              />
            </div>

            <button
              type="submit"
              className="w-full bg-accent hover:bg-accent/90 text-white font-semibold py-3 px-6 rounded transition-colors flex items-center justify-center gap-2"
            >
              <Send className="w-5 h-5" />
              Kirim via WhatsApp
            </button>

            <p className="text-xs text-foreground/50 text-center">
              Data akan dikirim langsung ke WhatsApp kami
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
