import React from "react"
import { Link } from "gatsby"

// "Back to ..." link shown at the top of detail pages (projects, findings,
// blog posts). The arrow is decorative: aria-hidden keeps it out of the link's
// accessible name, so a screen reader says just "Back to Work".
const BackLink = ({ to, label }) => (
  <Link to={to} className="back-link">
    <span aria-hidden="true">← </span>
    {label}
  </Link>
)

export default BackLink
