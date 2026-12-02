import React from "react"
import Layout from "../../components/Layout"
import BackLink from "../../components/BackLink"
import SEOmeta from "../../components/SEOmeta"
import Transcript from "../../components/Transcript"

const SkipToMainContentPage = () => {
  return (
    <Layout>
      <div className="page finding-detail">
        <article className="finding-detail__article">
          <BackLink to="/findings" label="Back to Findings" />
          <header className="finding-detail__header">
            <p className="finding-detail__category">
              Accessibility quick check
            </p>

            <h1 className="section-title finding-detail__title">Skip to Main Content</h1>

            <p className="finding-detail__summary">
              A practical accessibility review showing how skip links help
              keyboard users move directly to page content.
            </p>
          </header>

          <div className="finding-detail__layout">
            <div className="finding-detail__video-wrapper">
              <video
                className="finding-detail__video"
                width="1080"
                height="1350"
                controls
                preload="metadata"
                poster="/assets/video-covers/skip-to-main-content.jpg"
              >
                <source
                  src="/assets/videos/skip-to-main-content.mp4"
                  type="video/mp4"
                />
                Your browser does not support the video element.
              </video>
            </div>

            <div className="finding-detail__content">
              <section className="finding-detail__section">
                <h2>What is it?</h2>
                <p>
                  A skip link allows keyboard users to bypass repetitive
                  navigation and jump directly to the main content.
                </p>
              </section>

              <section className="finding-detail__section">
                <h2>Why it matters</h2>
                <p>
                  Without a skip link, keyboard users may need to tab through
                  every navigation item on each page.
                </p>
              </section>

              <section className="finding-detail__section">
                <h2>How to test</h2>
                <ol className="finding-detail__steps">
                  <li>Load the page.</li>
                  <li>Press Tab.</li>
                  <li>Verify the skip link appears.</li>
                  <li>Activate the link.</li>
                  <li>Confirm focus moves to main content.</li>
                </ol>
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
                  <li className="project-tools__item">Manual QA</li>
                </ul>
              </section>
            </div>
          </div>
          <Transcript />
        </article>
      </div>
    </Layout>
  )
}

export default SkipToMainContentPage

export const Head = ({ location }) => (
  <SEOmeta
    title="Skip to Main Content"
    description="A practical accessibility finding showing how skip links help keyboard users bypass repetitive navigation and reach main content faster."
    pathname={location?.pathname}
  />
)
