interface ContentProps {
  content: {
    html: string
    document: {
      title: string
    }
  }
}

export function Content({ content }: ContentProps) {
  return (
    <main
      id="main"
      tabIndex={-1}
      className="crt-shell pt-4 px-4 pb-16 leading-relaxed text-[var(--color-fg)] bg-[var(--color-bg)] min-h-screen focus:outline-none"
    >
      <div className="mt-24 mx-auto max-w-4xl">
        <h1 className="br-heading text-4xl mb-8 md:text-6xl">{content.document.title}</h1>
        <div
          className="adoc-content br-panel p-5 text-base md:p-8"
          dangerouslySetInnerHTML={{ __html: content.html }}
        />
      </div>
    </main>
  )
}
