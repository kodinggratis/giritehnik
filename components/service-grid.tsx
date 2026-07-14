'use client'

import { Wind, Droplet, Zap, Flame } from 'lucide-react'
import Image from 'next/image'
import { motion } from 'framer-motion'

export default function ServiceGrid() {
  const services = [
    {
      id: 'ac',
      title: 'Service AC Panggilan',
      subtitle: 'Prov. Nusa Tenggara Barat & Kota Mataram',
      keywords: 'Tukang AC terdekat di Canggu Bali, AC mati total',
      description: 'Perbaikan, servisan berkala, dan penggantian komponen AC profesional',
      icon: Wind,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      id: 'kulkas',
      title: 'Perbaikan Kulkas & Freezer',
      subtitle: 'Prov. Nusa Tenggara Barat & Kota Mataram',
      keywords: 'Service kulkas panggilan 24 jam Denpasar, kulkas tidak dingin',
      description: 'Khusus perbaikan kulkas 1 pintu, 2 pintu, dan freezer komersial',
      icon: Droplet,
      color: 'from-blue-600 to-blue-700',
    },
    {
      id: 'mesinCuci',
      title: 'Reparasi Mesin Cuci Berkualitas',
      subtitle: 'Prov. Nusa Tenggara Barat & Kota Mataram',
      keywords: 'Perbaikan mesin cuci mati total di Kuta, mesin cuci bersuara aneh',
      description: 'Mesin cuci otomatis, semi otomatis, dan perbaikan sistem kelistrikan',
      icon: Zap,
      color: 'from-purple-500 to-pink-500',
    },
    {
      id: 'kompor',
      title: 'Service Kompor Gas Tanam',
      subtitle: 'Prov. Nusa Tenggara Barat & Kota Mataram',
      keywords: 'Jasa service kompor gas bocor Sanur, kompor tidak nyala',
      description: 'Kompor gas tanam, kompor built-in, dan perbaikan regulasi gas',
      icon: Flame,
      color: 'from-orange-500 to-red-500',
    },
  ]

  return (
    <section className="py-20 lg:py-28 bg-muted" id='layanan'>
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">Layanan Profesional</h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Empat layanan utama dengan teknisi berpengalaman dan bergaransi resmi
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => {
            const Icon = service.icon
            return (
              <motion.a
                key={service.id}
                href="https://wa.me/6281999300587"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white rounded-lg p-6 border border-border hover:border-accent cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true, amount: 0.3 }}
                whileHover={{ 
                  y: -8,
                  boxShadow: '0 20px 40px rgba(255, 122, 0, 0.1)',
                }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Icon */}
                <motion.div 
                  className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4"
                  whileHover={{ 
                    backgroundColor: 'rgba(255, 122, 0, 0.2)',
                    scale: 1.1,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <Icon className="w-6 h-6 text-accent" />
                </motion.div>

                {/* Content */}
                <h3 className="text-lg font-bold text-foreground mb-2">{service.title}</h3>
                <p className="text-sm text-foreground/60 mb-3">{service.subtitle}</p>
                <p className="text-sm text-foreground/70 leading-relaxed">{service.description}</p>
              </motion.a>
            )
          })}
        </div>

        {/* Coverage Area */}
        <div className="mt-16 bg-white rounded-lg border border-border p-8">
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">Jangkauan Wilayah</h3>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <p className="font-semibold text-foreground mb-2">Kota Mataram</p>
              <p className="text-sm text-foreground/60 line-clamp-2">Mataram, Ampenan, Cakranegara, Sekarbela, Sandubaya</p>
            </div>
            <div>
              <p className="font-semibold text-foreground mb-2">Lombok Barat</p>
              <p className="text-sm text-foreground/60 line-clamp-2">Gerung, Batu Layar, Gunungsari, Lingsar, Narmada, Kediri, Labuapi, Kuripan, Lembar, Sekotong</p>
            </div>
            <div>
              <p className="font-semibold text-foreground mb-2">Lombok Tengah</p>
              <p className="text-sm text-foreground/60 line-clamp-2">Praya, Praya Barat, Praya Barat Daya, Praya Timur, Praya Tengah, Jonggat, Kopang, Janapria, Pringgarata, Batukliang, Batukliang Utara, Pujut</p>
            </div>
            <div>
              <p className="font-semibold text-foreground mb-2">Lombok Utara</p>
              <p className="text-sm text-foreground/60 line-clamp-2">Tanjung, Gangga, Kayangan, Bayan, Pemenang</p>
            </div>
            <div>
              <p className="font-semibold text-foreground mb-2">Lombok Timur</p>
              <p className="text-sm text-foreground/60 line-clamp-2">Selong, Aikmel, Jerowaru, Keruak, Labuhan Haji, Masbagik, Montong Gading, Pringgabaya, Pringgasela, Sakra, Sakra Barat, Sakra Timur, Sambelia, Sembalun, Sikur, Suela, Sukamulia, Terara, Wanasaba, Lenek, Suralaga</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
