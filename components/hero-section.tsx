'use client'

import Image from 'next/image'
import { MessageCircle, CheckCircle2 } from 'lucide-react'
import { motion } from 'framer-motion'

export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section className="relative min-h-screen bg-white overflow-hidden pt-20">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div 
            className="space-y-10"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {/* Headline */}
            <motion.h1 
              className="text-5xl md:text-6xl lg:text-6xl font-bold tracking-tight text-foreground leading-tight"
              variants={itemVariants}
            >
              Service Panggilan Cepat, Aman & Terpercaya
            </motion.h1>

            {/* Subheading */}
            <motion.p 
              className="text-lg text-foreground/60 leading-relaxed max-w-lg"
              variants={itemVariants}
            >
              Teknisi profesional terverifikasi untuk AC, kulkas, mesin cuci, dan kompor gas. Respons dalam 15 menit, garansi resmi, dan harga transparan.
            </motion.p>

            {/* Trust Points */}
            <motion.div className="space-y-4 pt-4" variants={containerVariants}>
              {['Garansi pengerjaan berstempel resmi', 'Teknisi terverifikasi keamanan', 'Melayani Kota Mataram, Lombok Barat, Lombok Tengah, Lombok Utara, Lombok Timur'].map((text, idx) => (
                <motion.div key={idx} className="flex items-center gap-3" variants={itemVariants}>
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80 font-medium">{text}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Button */}
            <motion.div className="pt-8" variants={itemVariants}>
              <motion.a
                href="https://wa.me/6281999300587"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-accent hover:bg-accent/90 text-white px-8 py-4 rounded font-semibold transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <MessageCircle size={20} />
                Chat via WhatsApp
              </motion.a>
              <p className="text-sm text-foreground/50 mt-4">Hubungi: 0819-9930-0587</p>
            </motion.div>
          </motion.div>

          {/* Right Image */}
          <motion.div 
            className="relative aspect-square lg:aspect-auto lg:h-96"
            variants={imageVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="absolute inset-0 -z-10 bg-accent/10 rounded-lg" />
            <Image
              src="/hero-technician.png"
              alt="Teknisi profesional Giri Tehnik"
              fill
              className="object-cover rounded-lg"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
