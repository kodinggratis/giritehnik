'use client'

import { Star } from 'lucide-react'
import { motion } from 'framer-motion'

export default function ReviewsSection() {
  const reviews = [
    {
      name: 'Ibu Siti Nurhaliza',
      location: 'Gerung, Lobok barat',
      rating: 5,
      title: 'Teknisi Profesional dan Jujur',
      text: 'AC saya tidak dingin sejak seminggu yang lalu. Giri Tehnik datang tepat waktu, mengecek dengan detail, dan memberikan harga yang sesuai. Hasilnya sempurna dan sudah 2 bulan ini AC berjalan normal. Sangat merekomendasikan!',
      service: 'Service AC Panggilan',
    },
    {
      name: 'Pak Komang Wirawan',
      location: 'Lembar, Lonok Barat',
      rating: 5,
      title: 'Respon Cepat dan Terpercaya',
      text: 'Kulkas saya tiba-tiba mati, dan saya panik karena makanan banyak. Saya hubungi Giri Tehnik jam 10 pagi, dan mereka datang sebelum jam 11. Masalahnya sudah teratasi dalam waktu 1 jam. Biaya juga sangat reasonable untuk kualitas kerjanya.',
      service: 'Perbaikan Kulkas',
    },
    {
      name: 'Ibu Dewi Saraswati',
      location: 'Kayangan, Lombok Utara',
      rating: 5,
      title: 'Garansi Resmi yang Terpercaya',
      text: 'Mesin cuci saya bersuara aneh. Teknisi Giri Tehnik mengganti beberapa komponen dan memberikan nota garansi yang jelas. Sangat senang dengan profesionalisme mereka. Ini adalah pengalaman service terbaik yang saya pernah alami.',
      service: 'Reparasi Mesin Cuci',
    },
    {
      name: 'Pak Nyoman Sudarsana',
      location: 'Rembiga, Kota Mataram',
      rating: 5,
      title: 'Tidak Ada Biaya Tersembunyi',
      text: 'Kompor gas saya bocor. Saya khawatir akan dikenai biaya mahal, tapi Giri Tehnik memberikan estimasi harga terlebih dahulu sebelum melakukan perbaikan. Transparan dan profesional. Akan merekomendasikan ke tetangga saya juga.',
      service: 'Service Kompor Gas & Kulkas',
    },
  ]

  return (
    <section id='ulasan' className="py-20 lg:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">Kepuasan Pelanggan</h2>
          <p className="text-lg text-foreground/60">Dipercaya oleh 800+ pelanggan di seluruh Nusa  Tenggara Barat dan Kota Mataram</p>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              className="border border-border rounded-lg p-8"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{ 
                borderColor: 'rgb(255, 122, 0)',
                boxShadow: '0 10px 30px rgba(255, 122, 0, 0.1)',
              }}
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>

              {/* Title and text */}
              <h4 className="font-bold text-foreground text-base mb-2">{review.title}</h4>
              <p className="text-foreground/70 leading-relaxed text-sm">{review.text}</p>

              {/* Reviewer info */}
              <div className="mt-6 pt-6 border-t border-border">
                <p className="font-semibold text-foreground text-sm">{review.name}</p>
                <p className="text-xs text-foreground/50 mt-1">{review.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
