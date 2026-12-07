import RgbOfficeShowcase from '@/components/RgbOfficeShowcase'

/**
 * ShowcaseGrid - the /showcase view on one glass sheet.
 *
 * A page head with a badge card on the right, then the Flagship build: the
 * five-tab product mock, the copy, the CTA, and the testimonial marquee that
 * runs under it. Same head and glass as Projects and Services, so the shell
 * reads as one system. Styles live in src/styles/showcase.css (.ktools).
 */
export default function ShowcaseGrid() {
  return (
    <section className="pgrid ktools" aria-labelledby="showcase-title">
      <header className="pgrid__head ktools__head">
        <div className="ktools__head-copy">
          <span className="pgrid__eyebrow">Showcase</span>
          <h1 className="pgrid__title" id="showcase-title">
            An office where every employee is an AI agent.
          </h1>
          <p className="pgrid__lede">
            My flagship build. Try the live demo below: click an agent and give it a task.
          </p>
        </div>

      </header>

      <div className="home__glass ktools__glass">
        <RgbOfficeShowcase />
      </div>
    </section>
  )
}
