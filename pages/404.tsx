import Link from 'next/link'
import Navigation from '@/components/Navigation'
import { SEO } from '@/components/SEO'

export default function Custom404() {
  return (
    <>
      <SEO title="Page Not Found" />
      <Navigation />
      <main
        id="main"
        tabIndex={-1}
        className="crt-shell min-h-screen pt-4 px-4 leading-relaxed focus:outline-none"
      >
        <div className="mt-28 mx-auto max-w-2xl text-center">
          <p aria-hidden="true" className="esper-readout mb-8">
            Esper // Enhance 224 to 176 // No match
          </p>
          <h1 className="br-heading text-4xl mb-10 md:text-6xl">404 - Page Not Found</h1>
          <p className="br-terminal mb-14 text-left text-base">
            Sorry, the page you are looking for does not exist.
          </p>
          <Link href="/about" className="br-button">
            Go to About Page
          </Link>
        </div>
      </main>
    </>
  )
}
