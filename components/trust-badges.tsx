'use client'

import { Star, Users, Clock, Shield } from 'lucide-react'
import { motion } from 'framer-motion'

export default function TrustBadges() {
  const badges = [
    {
      icon: Star,
      value: '4.9/5',
      description: '200+ ulasan pelanggan',
    },
    {
      icon: Users,
      value: '800+',
      description: 'Pelanggan puas',
    },
    {
      icon: Clock,
      value: '15 Min',
      description: 'Respon datang',
    },
    {
      icon: Shield,
      value: '100%',
      description: 'Garansi resmi',
    },
  ]

  return (
    <section className="bg-primary text-white py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          {badges.map((badge, index) => {
            const Icon = badge.icon
            return (
              <motion.div 
                key={index} 
                className="text-center space-y-3"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, amount: 0.5 }}
              >
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <Icon className="w-8 h-8 mx-auto text-accent opacity-90" />
                </motion.div>
                <motion.div 
                  className="text-3xl lg:text-4xl font-bold tracking-tight"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: index * 0.15 }}
                  viewport={{ once: true }}
                >
                  {badge.value}
                </motion.div>
                <p className="text-sm text-secondary-foreground">{badge.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
