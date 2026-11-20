// Text and styling for each Findings video poster.
// Read by scripts/make-video-covers.js (run with `npm run covers`).
//
// `color` and `shape` match the card order in
// src/components/AccessibilityFindings.js, so a poster looks like its card.
// `bg` / `fg` are approved pairings from CLAUDE.md "Approved design"
// (contrast ratio in the comment on each line).
// Keep `title` identical to the <h1> on the finding's page.

const CATEGORY = "Accessibility finding"

module.exports = [
  {
    slug: "skip-to-main-content",
    category: CATEGORY,
    title: "Skip to Main Content",
    subtitle: "Improving keyboard navigation",
    bg: "#A8482A", // terracotta
    fg: "#F2EBDD", // cream on terracotta: 4.88:1
    shape: "circle",
  },
  {
    slug: "unlabelled-slider",
    category: CATEGORY,
    title: "Fixing an Unlabeled Slider",
    subtitle: "Screen reader support",
    bg: "#D9A441", // mustard
    fg: "#1F2328", // ink on mustard: 7.02:1
    shape: "square",
  },
  {
    slug: "bypassing-an-inaccessible-map",
    category: CATEGORY,
    title: "Bypassing an Inaccessible Map",
    subtitle: "Keyboard and screen reader support",
    bg: "#1E3A4C", // dark blue
    fg: "#F2EBDD", // cream on dark blue: 10.03:1
    shape: "triangle",
  },
  {
    slug: "custom-form-validation",
    category: CATEGORY,
    title: "Custom Form Validation",
    subtitle: "Keyboard support",
    bg: "#9DB59A", // sage
    fg: "#1F2328", // ink on sage: 7.15:1
    shape: "half",
  },
  {
    slug: "search-popup-keyboard-support",
    category: CATEGORY,
    title: "Fixing an Unreachable Search Field",
    subtitle: "Keyboard support",
    bg: "#E6B9A6", // pink
    fg: "#1F2328", // ink on pink: 8.92:1
    shape: "quarter",
  },
]
