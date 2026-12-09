import { GetStaticProps } from 'next'
import Navigation from '@/components/Navigation'
import { SEO } from '@/components/SEO'
import { siteConfig } from '@/lib/config'
import { getPageData, PageData } from '@/lib/content'

interface AboutPageProps {
  aboutContent: PageData
  workContent: PageData
}

export default function AboutPage({ aboutContent, workContent }: AboutPageProps) {
  if (!aboutContent || !workContent) {
    return <div>Page not found</div>
  }

  return (
    <>
      <SEO
        title={aboutContent.document.title}
        canonical={`${siteConfig.headerMetadata.siteUrl}/${aboutContent.slug}`}
      />
      <Navigation />
      <main
        id="main"
        tabIndex={-1}
        className="crt-shell relative isolate min-h-screen overflow-hidden pt-4 pl-4 pr-4 pb-8 leading-relaxed text-[var(--color-fg)] bg-[var(--color-bg)] focus:outline-none"
      >
        <div className="relative z-10 mt-20 mx-auto max-w-6xl px-0 md:px-8 xl:px-16">
          <section className="esper-frame mb-14">
            <div aria-hidden="true" className="esper-hud">
              <span>Esper 2.4 // photo analysis</span>
              <span>Track 45 left // stop</span>
              <span>Enhance 224 to 176</span>
            </div>
            <div className="esper-viewport px-5 pt-10 pb-14 md:px-14 md:pt-14 md:pb-20">
              <span aria-hidden="true" className="esper-target hidden md:block" />
              <div className="relative z-10">
                <p className="br-caption mb-8 text-xs md:text-sm">
                  Stuttgart, November 2019 &middot; System architect / collaboration over processes
                </p>
                <h1 className="br-title mb-10 md:mb-12">
                  <span className="sr-only">About </span>Maik Figura
                </h1>
                <p className="br-terminal max-w-2xl text-base md:text-lg">
                  Building resilient systems with domain language, observability, and a bias for
                  useful software.
                </p>
              </div>
            </div>
            <div aria-hidden="true" className="esper-hud">
              <span>X 0224 // Y 0176 // Z 4.0</span>
              <span>48.78 N // 9.18 E</span>
            </div>
          </section>

          <ul
            aria-label="Highlights"
            className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-16"
          >
            <li className="vk-card">
              <span className="vk-card-value">10+</span>
              <span className="vk-card-label">Years Exp</span>
            </li>
            <li className="vk-card">
              <span className="vk-card-value">People</span>
              <span className="vk-card-label">Before systems</span>
            </li>
            <li className="vk-card">
              <span className="vk-card-value">Resilience</span>
              <span className="vk-card-label">By design</span>
            </li>
            <li className="vk-card">
              <span className="vk-card-value">Collab&shy;oration</span>
              <span className="vk-card-label">Before Processes</span>
            </li>
          </ul>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="br-heading text-3xl mb-8">Origin story</h2>
              <div
                className="adoc-content br-panel p-5 text-base md:p-6"
                dangerouslySetInnerHTML={{ __html: aboutContent.html }}
              />
            </div>

            <div>
              <h2 className="br-heading text-3xl mb-4">The adventures so far</h2>
              <div
                className="adoc-content timeline-cards"
                dangerouslySetInnerHTML={{ __html: workContent.html }}
              />
            </div>
          </div>
        </div>
      </main>
    </>
  )
}

export const getStaticProps: GetStaticProps<AboutPageProps> = async () => {
  const aboutContent = getPageData('about')
  const workContent = getPageData('work')

  if (!aboutContent || !workContent) {
    return {
      notFound: true,
    }
  }

  return {
    props: {
      aboutContent,
      workContent,
    },
  }
}
