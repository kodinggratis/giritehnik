'use client'

import { useState, useEffect } from 'react'
import StickyHeader from '@/components/sticky-header'
import HeroSection from '@/components/hero-section'
import WorkflowSection from '@/components/workflow-section'
import ServiceGrid from '@/components/service-grid'
import ReviewsSection from '@/components/reviews-section'
import MapSection from '@/components/map-section'
import TrustBadges from '@/components/trust-badges'
import ContactSection from '@/components/contact-section'
import Footer from '@/components/footer'

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <main className="w-full">
      <StickyHeader />
      <div id="hero">
        <HeroSection />
      </div>
      <TrustBadges />
      <WorkflowSection />
      <div id="services">
        <ServiceGrid />
      </div>
      <div id="reviews">
        <ReviewsSection />
      </div>
      <div id="map">
        <MapSection />
      </div>
      <div id="contact">
        <ContactSection />
      </div>
      <Footer />
    </main>
  )
}
