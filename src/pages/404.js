import React from "react"
import SEOmeta from "../components/SEOmeta"
import Layout from "../components/Layout"

const Error = () => {
  return (
    <Layout>
      <div className="error-page">
        <section>
          {/* One h1 that reads "404: Page not found" to a screen reader. The
              big "404" is a span so it can be styled separately, and the
              colon is visually hidden because the layout already separates
              the two parts. */}
          <h1>
            <span className="error-page__code">
              404<span className="visually-hidden">:</span>
            </span>{" "}
            Page not found
          </h1>
        </section>
      </div>
    </Layout>
  )
}

export default Error

export const Head = () => <SEOmeta title="Page not found" />
