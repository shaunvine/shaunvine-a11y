import React from "react"
import Layout from "../components/Layout"
import SEOmeta from "../components/SEOmeta"
import AccessibilityFindings from "../components/AccessibilityFindings"

const FindingsPage = () => {
  return (
    <Layout>
      <div className="page findings-page">
        <header className="findings-page__header">
          <h1 className="section-title">Accessibility findings</h1>

          <p className="section-intro">
            Short accessibility and QA reviews demonstrating common issues and
            practical testing techniques.
          </p>
        </header>

        <AccessibilityFindings showHeader={false} headingLevel={2} />
      </div>
    </Layout>
  )
}

export default FindingsPage

export const Head = ({ location }) => (
  <SEOmeta
    title="Accessibility findings"
    description="Accessibility and QA findings from practical website testing, including keyboard navigation, focus management, screen reader testing, and usability review."
    image="/assets/images/findings-og.jpg"
    pathname={location?.pathname}
  />
)
