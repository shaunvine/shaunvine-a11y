import React from "react"
import SEOmeta from "../components/SEOmeta"
import Layout from "../components/Layout"
import OutdoorImages from "../components/OutdoorImages"

const ThankYouPage = () => {
  return (
    <Layout>
      <div className="page">
        <section className="thankyou-page">
          <div>
            <h1 className="section-title thankyou-page">
              Thank you for contacting me.
            </h1>
            <p>Your form has been successfully sent.</p>
            <p>I generally answer within one business day.</p>
          </div>
        </section>
        <section>
          <OutdoorImages />
        </section>
      </div>
    </Layout>
  )
}

export default ThankYouPage

export const Head = ({ location }) => (
  <SEOmeta
    title="Thank you"
    description="Thank you for contacting me. Your form has been successfully sent. I generally answer within one business day."
    image="/images/shaun-vine-portfolio.jpg"
    pathname={location?.pathname}
    noindex
  />
)
