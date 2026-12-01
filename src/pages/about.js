import React from "react"
import SEOmeta from "../components/SEOmeta"
import Layout from "../components/Layout"
import { StaticImage } from "gatsby-plugin-image"
import ClientTestimonials from "../components/ClientTestimonials"
import OutdoorImages from "../components/OutdoorImages"
import HowIWork from "../components/HowIWork"
import Skills from "../components/Skills"

const About = () => {
  return (
    <Layout>
      <div className="page about-page-redesign">
        <header className="findings-page__header">
          <h1 className="section-title">About</h1>
        </header>

        <section className="about-intro">
          <div className="about-intro__content">
            <p>
              <strong>Hi, I'm Shaun.</strong> I'm a Manual QA Specialist with a
              focus on accessibility, CPACC certified, working remotely with
              teams across the US and beyond.
            </p>

            <p>
              For more than 8 years, I've helped teams improve website quality,
              accessibility, and content accuracy through practical testing,
              documentation, and review.
            </p>

            <p>
              My background combines manual QA, accessibility testing, content
              engineering, CMS implementation, AI-assisted development, and
              collaboration with design and development teams.
            </p>
          </div>

          <div className="about-intro__image">
            <StaticImage
              src="../assets/images/general/about.png"
              alt="Shaun Vine in snowboarding gear climbing a mountain with friends"
              className="about-img"
              placeholder="blurred"
            />
          </div>
        </section>

        <HowIWork />

        <section
          className="about-experience"
          aria-labelledby="about-experience-heading"
        >
          <div className="section-header section-header--center">
            <h2 id="about-experience-heading" className="section-title">
              Experience
            </h2>
          </div>

          <div className="about-experience__grid">
            <article className="about-experience__card">
              <h3>Professional experience</h3>

              {/* role="list": Safari drops list semantics when bullets are
                  removed in CSS */}
              <ul role="list">
                <li>TenGun Design — Content Engineer | QA Specialist</li>
                <li>Designit / Rational — Content Engineer | QA Specialist</li>
                <li>Freelance Website & Graphic Design</li>
                <li>Front-end website development</li>
              </ul>
            </article>
          </div>
        </section>

        <Skills />

        <ClientTestimonials />

        <OutdoorImages />
      </div>
    </Layout>
  )
}

export default About

export const Head = ({ location }) => (
  <SEOmeta
    title="About"
    description="Creative Technologist with 8+ years of experience in manual QA, accessibility testing, CMS implementation, and web design. Working remotely with teams across the US and beyond."
    image="/assets/images/shaun-vine-portfolio.jpg"
    pathname={location?.pathname || "/about"}
    includeJsonLd={false}
  />
)
