import Footer from '@rkr/gauss/components/organisms/footer'
import Navbar from '@rkr/gauss/components/molecules/navbar'
import { QueryProvider } from '@rkr/gauss/hooks/useQuery'
import { ToastProvider } from '@rkr/gauss/hooks/useToast'
import type { Metadata } from 'next'
import { Inter, Manrope } from 'next/font/google'
import { headers } from 'next/headers'
import { routes } from '../constants'
import { getAnnouncement } from '../lib/announcement'
import { getClientIp } from '../lib/getClientIp'
import { postPageView } from '../lib/pageView'
import GaussNextProvider from './components/gaussProvider'
import '../theme/dark.css'
import '../theme/light.css'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
})

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  weight: ['200', '300', '400', '500', '600', '700', '800'],
})

const description =
  'Player stats, leaderboards, seasons, tournaments and challenges for Run Kitty Run, the Warcraft 3 custom map.'

export const metadata: Metadata = {
  metadataBase: new URL('https://rkr-w3.vercel.app'),
  title: 'RKR Stats - Warcraft 3 Custom Map Statistics',
  description,
  keywords: [
    'Warcraft 3',
    'custom map',
    'Run Kitty Run',
    'strategy',
    'co-op game',
    'multiplayer',
    'runkittyrun',
    'rkr',
    'warcraft3',
    'reforged',
    'map',
    'coop',
  ],
  authors: { name: 'Warcraft 3 Custom Maps Community' },
  openGraph: {
    title: 'RKR Stats - Warcraft 3 Custom Map Statistics',
    description,
    type: 'website',
    images: [{ url: '/rkr-icon-primary-x64.png' }],
    url: '/',
  },
  robots: {
    index: true,
    follow: true,
  },
  twitter: {
    card: 'summary',
    description,
    images: ['/rkr-icon-primary-x64.png'],
  },
  verification: {
    google: '4BStbCZAJGxWyjIjzPF8D807sohjzI8OtB7UwrDIz-o',
  },
  other: {
    'page-topic': 'Game',
    'page-type': 'Software Download',
    audience: 'All',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/favicon.ico', sizes: '48x48' },
    ],
  },
  alternates: {
    canonical: './',
  },
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const headersList = await headers()
  const pathname = headersList.get('x-pathname') ?? '/'
  const ip = getClientIp(headersList)

  await postPageView(pathname, ip ?? 'unknown', headersList.get('user-agent'))
  const announcement = await getAnnouncement()

  return (
    <html dir="ltr" lang="en">
      <body className={`${inter.variable} ${manrope.variable}`}>
        <GaussNextProvider>
          <QueryProvider>
            <ToastProvider>
              <Navbar announcement={announcement} routes={routes} />
              {children}
              <Footer />
            </ToastProvider>
          </QueryProvider>
        </GaussNextProvider>
      </body>
    </html>
  )
}
