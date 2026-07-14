'use client'

import { MapPin, Phone, Clock } from 'lucide-react'

export default function MapSection() {
  return (
    <section className="py-20 lg:py-28 bg-muted">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Map */}
          <div className="h-80 lg:h-96 rounded-lg overflow-hidden bg-slate-200 shadow-md">
            <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d31550.98671805798!2d116.07217257431638!3d-8.7035765!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dcdbd0ad13384fd%3A0x149a2881c4457305!2sSERVICE%20KULKAS%20%2C%20MESIN%20CUCi(%20GIRI%20TEHNIK%20)!5e0!3m2!1sen!2sid!4v1783484169045!5m2!1sen!2sid" width="600" height="450" style={{border:0}} allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin"></iframe>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            {/* Alamat */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent mt-1 shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground">Lokasi</h3>
                  <p className="text-foreground/70 text-sm">Gumese tengah giri Tembesi, Kec. Gerung, Kabupaten Lombok Barat, Nusa Tenggara Bar. 83363</p>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-accent mt-1 shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground">Hubungi Kami</h3>
                  <a href="https://wa.me/6281999300587" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent/80 font-medium text-sm">
                    0819-9930-0587
                  </a>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-accent mt-1 shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground">Jam Kerja</h3>
                  <p className="text-foreground/70 text-sm">Senin - Minggu: 08:00 - 18:00 WITA</p>
                  <p className="text-foreground/70 text-sm mt-1">Darurat: Hubungi WhatsApp kapan saja</p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-6">
              <a
                href="https://wa.me/6281999300587"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-accent hover:bg-accent/90 text-white px-6 py-3 font-semibold rounded transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.783 1.14L.855 2.677 3.1 9.694a9.861 9.861 0 001.469 5.383c3.119 5.359 9.291 7.445 14.861 5.378 5.571-2.066 9.106-7.66 8.654-13.16-.525-6.375-6.7-11.092-13.736-10.952z" /></svg>
                Hubungi via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
