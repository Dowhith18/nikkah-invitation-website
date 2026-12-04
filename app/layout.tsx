import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Manrope, Noto_Naskh_Arabic } from 'next/font/google'
import './globals.css'

const serif = Cormorant_Garamond({ subsets: ['latin'], variable: '--font-editorial' })
const sans = Manrope({ subsets: ['latin'], variable: '--font-body' })
const arabic = Noto_Naskh_Arabic({ subsets: ['arabic'], variable: '--font-arabic' })
const origin = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000'

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: 'Dowhith & Shemashbi | Our Nikkah',
  description: 'Join us for the Nikkah of Dowhith Ansari and Shemashbi on 20 December 2026 in Bhavani.',
  openGraph: { title: 'Dowhith & Shemashbi | Our Nikkah', description: 'A little invitation to a beautiful beginning. Join us on 20 December 2026 in Bhavani.', images: [{ url: '/card-art.png', width: 1024, height: 1536, alt: 'Lavender floral Nikkah invitation' }], type: 'website' },
  twitter: { card: 'summary_large_image' },
}
export const viewport: Viewport = { themeColor: '#faf7f2', colorScheme: 'light' }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className="bg-background"><body className={`${serif.variable} ${sans.variable} ${arabic.variable} font-sans`}>{children}</body></html>
}
