import Footer from '@/components/organisms/footer'
import Navbar from '@/components/molecules/navbar'
import { QueryProvider } from '@rkr/gauss/hooks/useQuery'
import { ToastProvider } from '@rkr/gauss/hooks/useToast'
import type { Metadata } from 'next'
import { Inter, Manrope } from 'next/font/google'
import { cookies } from 'next/headers'
import { routes } from '../constants'
import GaussNextProvider from './components/gaussProvider'
import '../theme/dark.css'
import '../theme/light.css'
import './globals.css'

export const metadata: Metadata = {
  title: { default: 'RKR Admin', template: '%s | RKR Admin' },
  description: 'Administration panel for RKR Stats.',
  robots: { index: false, follow: false },
}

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

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const cookieStore = await cookies()
  const isLoggedIn = cookieStore.has('admin_session')

  return (
    <html dir="ltr" lang="en">
      <body className={`${inter.variable} ${manrope.variable}`}>
        <GaussNextProvider>
          <QueryProvider>
            <ToastProvider>
              {isLoggedIn && <Navbar routes={routes} withAnnouncement={false} />}
              {children}
              <Footer />
            </ToastProvider>
          </QueryProvider>
        </GaussNextProvider>
      </body>
    </html>
  )
}
