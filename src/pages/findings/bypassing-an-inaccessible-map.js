import React from "react"
import Layout from "../../components/Layout"
import BackLink from "../../components/BackLink"
import SEOmeta from "../../components/SEOmeta"
import Transcript from "../../components/Transcript"
import ExternalLink from "../../components/ExternalLink"

const transcriptContent = (
  <>
    <p>
      Google Maps markers are not fully keyboard accessible. Google acknowledges
      this limitation.
    </p>
    <p>
      Mouse users can click any marker on the map to view contest details. On
      the Surf Contest Atlas, clicking a marker near French Polynesia opens a
      tooltip showing the contest name — in this case, the Lexus Tahiti Pro —
      and updates the results to show 1 of 83 contests filtered.
    </p>
    <p>
      Keyboard users need to tab to markers or filters to view the same results.
      Using the keyboard, a filter can be applied — for example, activating the
      WSL Tour button updates results to show 15 of 83 contests. So far the
      keyboard experience is working.
    </p>
    <p>
      The problem appears when the user continues tabbing to explore map
      markers. Tab reaches one marker near Brazil, indicated by a blue focus
      outline. But the next Tab press skips directly to the fullscreen button,
      bypassing all other markers. The following Tab moves to the map navigation
      controls. Every other marker on the map is unreachable by keyboard.
    </p>
    <p>
      The accessible alternative: after a keyboard user applies a filter, they
      can Tab to the "Go to Results" button in the filter bar and press Enter to
      activate it. Focus moves directly to the filtered contest results — no map
      interaction needed.
    </p>
    <p>
      When a fix isn't possible, provide an equivalent alternative. This
      approach satisfies{" "}
      <ExternalLink href="https://www.w3.org/WAI/WCAG21/Understanding/bypass-blocks.html">
        WCAG 2.4.1 — Bypass Blocks (Level A)
      </ExternalLink>
      .
    </p>
  </>
)

const BypassingInaccessibleMapPage = () => {
  return (
    <Layout>
      <div className="page finding-detail">
        <article className="finding-detail__article">
          <BackLink to="/findings" label="Back to Findings" />
          <header className="finding-detail__header">
            <p className="finding-detail__category">
              Accessibility quick check
            </p>

            <h1 className="section-title finding-detail__title">
              Bypassing an Inaccessible Map
            </h1>

            <p className="finding-detail__summary">
              Google Maps markers are not fully keyboard accessible. This review
              shows how one map-based site provides a keyboard-accessible
              alternative so users are not left behind.
            </p>

            <a href="#transcript" className="finding-detail__transcript-link">
              Read the full transcript <span aria-hidden="true">↓</span>
            </a>
          </header>

          <div className="finding-detail__layout">
            <div className="finding-detail__video-wrapper">
              <video
                className="finding-detail__video"
                width="1080"
                height="1350"
                controls
                preload="metadata"
                poster="/assets/video-covers/bypassing-an-inaccessible-map.jpg"
              >
                <source
                  src="/assets/videos/bypassing-an-inaccessible-map.mp4"
                  type="video/mp4"
                />
                Your browser does not support the video element.
              </video>
            </div>

            <div className="finding-detail__content">
              <section className="finding-detail__section">
                <h2>What is it?</h2>
                <p>
                  Google Maps markers are not fully keyboard accessible — Tab
                  reaches one marker, then skips to the fullscreen button,
                  leaving all others unreachable.
                </p>
              </section>

              <section className="finding-detail__section">
                <h2>Why it matters</h2>
                <p>
                  Keyboard users cannot access the same content as mouse users,
                  leaving the majority of map markers — and the results behind
                  them — effectively hidden.
                </p>
              </section>

              <section className="finding-detail__section">
                <h2>How to test</h2>
                <ol className="finding-detail__steps">
                  <li>Load the page.</li>
                  <li>Use Tab to navigate into the map.</li>
                  <li>Count how many markers receive keyboard focus.</li>
                  <li>Check whether Tab skips past remaining markers.</li>
                  <li>
                    Confirm an accessible alternative exists to reach the same
                    content.
                  </li>
                </ol>
              </section>

              <section className="finding-detail__section">
                <h2>The fix</h2>
                <p>
                  When a third-party component cannot be made fully accessible,
                  provide an equivalent alternative. Here, a "Go to Results"
                  button in the filter bar gives keyboard users a direct path to
                  the filtered contest results after applying a filter — no map
                  interaction required. This satisfies WCAG 2.4.1.
                </p>
              </section>

              <section className="finding-detail__section">
                <h2 id="wcag-reference-heading">WCAG reference</h2>
                <ul
                  className="finding-detail__list"
                  role="list"
                  aria-labelledby="wcag-reference-heading"
                >
                  <li>
                    <ExternalLink href="https://www.w3.org/WAI/WCAG21/Understanding/bypass-blocks.html">
                      WCAG 2.4.1 — Bypass Blocks (Level A)
                    </ExternalLink>
                  </li>
                </ul>
              </section>

              <section className="finding-detail__section">
                <h2 id="related-skills-heading">Related skills</h2>

                <ul
                  className="project-tools__list"
                  role="list"
                  aria-labelledby="related-skills-heading"
                >
                  <li className="project-tools__item">Accessibility Testing</li>
                  <li className="project-tools__item">Keyboard Navigation</li>
                  <li className="project-tools__item">Screen Reader Support</li>
                  <li className="project-tools__item">Manual QA</li>
                </ul>
              </section>
            </div>
          </div>

          <Transcript transcript={transcriptContent} />
        </article>
      </div>
    </Layout>
  )
}

export default BypassingInaccessibleMapPage

export const Head = ({ location }) => (
  <SEOmeta
    title="Bypassing an Inaccessible Map"
    description="Google Maps markers are not fully keyboard accessible. This review shows how a map-based site provides a keyboard-accessible alternative so users are not left behind."
    pathname={location?.pathname}
  />
)
