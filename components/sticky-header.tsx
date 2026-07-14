'use client'

import { MessageCircle } from 'lucide-react'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function StickyHeader() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white shadow-sm border-b border-border'
          : 'bg-white/50 backdrop-blur-md'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="text-lg font-bold tracking-tight text-primary">
          Giri Tehnik
        </div>
        
        {/* Navigation */}
        <nav className="hidden md:flex gap-12 text-sm font-medium text-foreground/60">
          {['Layanan', 'Ulasan', 'Kontak'].map((item, idx) => (
            <motion.a
              key={idx}
              href={`#${item.toLowerCase()}`}
              className="hover:text-foreground transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {item}
            </motion.a>
          ))}
        </nav>

        {/* CTA Button */}
        <motion.a
          href="https://wa.me/6281999300587"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-accent hover:bg-accent/90 text-white px-5 py-2.5 rounded text-sm font-medium transition-colors"
          whileHover={{ scale: 1.05, boxShadow: '0 10px 20px rgba(255, 122, 0, 0.3)' }}
          whileTap={{ scale: 0.95 }}
        >
          <MessageCircle size={16} />
          <span className="hidden sm:inline">Chat Sekarang</span>
          <span className="sm:hidden">Chat</span>
        </motion.a>
      </div>
    </header>
  )
}
