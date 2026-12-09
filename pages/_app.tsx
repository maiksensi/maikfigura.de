import '../styles/globals.css'
import type { AppProps } from 'next/app'
import { IBM_Plex_Mono, VT323 } from 'next/font/google'

const display = VT323({ subsets: ['latin'], weight: '400', variable: '--font-br-display' })
const body = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-br-body',
})

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div
      className={`${display.variable} ${body.variable} br-fonts bg-[var(--color-bg)] text-[var(--color-fg)] min-h-screen`}
    >
      <Component {...pageProps} />
    </div>
  )
}
