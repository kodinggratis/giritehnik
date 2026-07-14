'use client'

import { MessageSquare, CheckCircle2, Wrench } from 'lucide-react'
import { motion } from 'framer-motion'

export default function WorkflowSection() {
  const steps = [
    {
      number: 1,
      icon: MessageSquare,
      title: 'Pesan Sekarang',
      description: 'Chat via WhatsApp dan sampaikan kerusakan Anda dengan detail.',
    },
    {
      number: 2,
      icon: CheckCircle2,
      title: 'Estimasi Jelas',
      description: 'Teknisi mengecek kerusakan dan memberikan biaya transparan di awal.',
    },
    {
      number: 3,
      icon: Wrench,
      title: 'Perbaikan Profesional',
      description: 'Dikerjakan langsung dengan suku cadang asli dan garansi resmi.',
    },
  ]

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Proses Sederhana & Transparan
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Dari pemesanan hingga selesai, semua proses dijelaskan dengan detail dan transparansi biaya
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.div 
                key={index} 
                className="relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true, amount: 0.3 }}
              >
                {/* Number circle */}
                <motion.div 
                  className="w-14 h-14 rounded-full bg-primary text-white font-bold text-lg flex items-center justify-center mb-6"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  {step.number}
                </motion.div>

                {/* Connector line on desktop */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-7 left-14 w-full h-0.5 bg-border -z-10 translate-x-full" style={{width: 'calc(100% + 1rem)'}} />
                )}

                {/* Content */}
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-foreground">{step.title}</h3>
                  <p className="text-foreground/60 leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
