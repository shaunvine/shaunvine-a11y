import React from "react"
import { Link } from "gatsby"

const findings = [
  {
    slug: "skip-to-main-content",
    category: "Accessibility quick check",
    title: "Skip to Main Content",
    summary:
      "A quick review of how skip links improve keyboard navigation and help users reach page content faster.",
    imageAlt: "Screenshot showing a Skip to Main Content accessibility check",
  },

  {
    slug: "unlabelled-slider",
    category: "Accessibility quick check",
    title: "Fixing an Unlabeled Slider",
    summary:
      "A review of an accessibility issue where a decade slider exposed its value but lacked an accessible name, making its purpose unclear to screen reader users.",
    imageAlt:
      "Title card reading Fixing an Unlabeled Slider with the subtitle Screen Reader Support",
  },

  {
    slug: "bypassing-an-inaccessible-map",
    category: "Accessibility quick check",
    title: "Bypassing an Inaccessible Map",
    summary:
      "Google Maps markers are not fully keyboard accessible. This review shows how one site provides a keyboard-accessible alternative so users are not left behind.",
    imageAlt:
      "Title card reading Bypassing an Inaccessible Map with the subtitle Keyboard & Screen Reader Support",
  },

  {
    slug: "custom-form-validation",
    category: "Accessibility quick check",
    title: "Custom Form Validation",
    summary:
      "Native browser validation fires one alert at a time and breaks focus management. This review shows how custom JavaScript validation fixes the experience for keyboard users.",
    imageAlt:
      "Title card reading Custom Form Validation with the subtitle Keyboard Support",
  },

  {
    slug: "search-popup-keyboard-support",
    category: "Accessibility quick check",
    title: "Fixing an Unreachable Search Field",
    summary:
      "A search popup opens with the keyboard, but focus never reaches the search field — leaving the search feature unusable without a mouse. A look at why this fails WCAG 2.1.1 rather than the keyboard-trap criterion it resembles.",
    imageAlt:
      "Title card reading Fixing an Unreachable Search Field with the subtitle Keyboard Support",
  },
]

// Card colors and shapes repeat in this order. Each pairing is an approved
// text/background pair (see the Findings cards section in main.css).
const CARD_STYLES = [
  { color: "terracotta", shape: "circle" },
  { color: "mustard", shape: "square" },
  { color: "blue", shape: "triangle" },
  { color: "sage", shape: "half" },
  { color: "pink", shape: "quarter" },
]

// headingLevel is the level of each card title. Only 2 to 6 are allowed (an h1
// belongs to the page title); anything else falls back to 3. The homepage uses
// the default because its section heading is an h2; /findings passes 2 because
// its page h1 is directly above the cards.
const AccessibilityFindings = ({ showHeader = true, limit, headingLevel = 3 }) => {
  const level = Number.isInteger(headingLevel) && headingLevel >= 2 && headingLevel <= 6 ? headingLevel : 3
  const CardHeading = `h${level}`
  const visibleFindings = limit ? findings.slice(0, limit) : findings
  return (
    <section
      className="findings"
      id="accessibility-findings"
      aria-labelledby={showHeader ? "findings-heading" : undefined}
    >
      {showHeader && (
        <div className="section-header">
          <h2 id="findings-heading" className="section-title">Accessibility findings</h2>

          <p className="section-intro">
            Short accessibility and QA reviews demonstrating common issues and
            practical testing techniques.
          </p>
        </div>
      )}

      <div className="findings__grid">
        {visibleFindings.map((finding, index) => {
          const style = CARD_STYLES[index % CARD_STYLES.length]
          return (
            <article
              className={`finding-card finding-card--${style.color}`}
              key={finding.slug}
            >
              {/* Decorative shape, drawn in the card's text color */}
              <div
                className={`finding-card__icon finding-card__icon--${style.shape}`}
                aria-hidden="true"
              />

              <p className="finding-card__category">{finding.category}</p>

              {/* The one link on the card. Its ::after is stretched over the
                  whole card in CSS, so the card is one click target, and its
                  accessible name is just the title. */}
              <CardHeading className="finding-card__title">
                <Link to={`/findings/${finding.slug}`}>{finding.title}</Link>
              </CardHeading>

              <p className="finding-card__summary">{finding.summary}</p>

              {/* Visual cue only, not a second link. Hidden from screen
                  readers because the link above already says it. */}
              <p className="finding-card__cue" aria-hidden="true">
                Read the finding
              </p>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default AccessibilityFindings
