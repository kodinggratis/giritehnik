import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Service AC, Kulkas & Mesin Cuci Panggilan Bali - Giri Tehnik',
  description: 'Giri Tehnik melayani service AC, kulkas, mesin cuci, dan kompor gas panggilan di Bali. Teknisi jujur, respon cepat, dan bergaransi resmi. Hubungi 081999300587',
  generator: 'v0.app',
  keywords: 'service ac bali, teknisi ac terdekat, perbaikan kulkas denpasar, mesin cuci bali, jasa service kompor gas',
  openGraph: {
    title: 'Service AC, Kulkas & Mesin Cuci Panggilan Bali - Giri Tehnik',
    description: 'Teknisi profesional dengan respons cepat untuk semua kebutuhan perbaikan elektronik rumah tangga Anda.',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#0B3C5D' },
    { media: '(prefers-color-scheme: dark)', color: '#0B3C5D' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className="bg-background">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'HomeAndConstructionBusiness',
              name: 'Giri Tehnik',
              image: 'https://giritehnikbali.com/hero-technician.png',
              '@id': 'https://giritehnikbali.com',
              url: 'https://giritehnikbali.com',
              telephone: '+6281999300587',
              priceRange: '$$',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Jl. Gg. Giri No.1',
                addressLocality: 'Denpasar',
                addressRegion: 'Bali',
                postalCode: '80234',
                addressCountry: 'ID',
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: -8.6500,
                longitude: 115.2166,
              },
              openingHoursSpecification: {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
                opens: '08:00',
                closes: '18:00',
              },
              sameAs: ['https://goo.gl'],
            }),
          }}
        />
      </head>
      <body className="antialiased font-sans">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
