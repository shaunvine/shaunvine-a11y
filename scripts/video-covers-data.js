// Text and styling for each Findings video poster.
// Read by scripts/make-video-covers.js (run with `npm run covers`).
//
// `color` and `shape` match the card order in
// src/components/AccessibilityFindings.js, so a poster looks like its card.
// `bg` / `fg` are approved pairings from CLAUDE.md "Approved design"
// (contrast ratio in the comment on each line).
// `video` is the file whose width and height the cover is generated at.
// Keep `title` identical to the <h1> on the finding's page.

const CATEGORY = "Accessibility quick check"

module.exports = [
  {
    slug: "skip-to-main-content",
    video: "skip-to-main-content.mp4", // file in static/assets/videos/; its size sets the cover size
    category: CATEGORY,
    title: "Skip to Main Content",
    subtitle: "Improving keyboard navigation",
    bg: "#A8482A", // terracotta
    fg: "#F2EBDD", // cream on terracotta: 4.88:1
    shape: "circle",
  },
  {
    slug: "unlabelled-slider",
    video: "decade-slider.mp4", // file in static/assets/videos/; its size sets the cover size
    category: CATEGORY,
    title: "Fixing an Unlabeled Slider",
    subtitle: "Screen reader support",
    bg: "#D9A441", // mustard
    fg: "#1F2328", // ink on mustard: 7.02:1
    shape: "square",
  },
  {
    slug: "bypassing-an-inaccessible-map",
    video: "bypassing-an-inaccessible-map.mp4", // file in static/assets/videos/; its size sets the cover size
    category: CATEGORY,
    title: "Bypassing an Inaccessible Map",
    subtitle: "Keyboard and screen reader support",
    bg: "#1E3A4C", // dark blue
    fg: "#F2EBDD", // cream on dark blue: 10.03:1
    shape: "triangle",
  },
  {
    slug: "custom-form-validation",
    video: "form-validation.mp4", // file in static/assets/videos/; its size sets the cover size
    category: CATEGORY,
    title: "Custom Form Validation",
    subtitle: "Keyboard support",
    bg: "#9DB59A", // sage
    fg: "#1F2328", // ink on sage: 7.15:1
    shape: "half",
  },
  {
    slug: "search-popup-keyboard-support",
    video: "search-popup.mp4", // file in static/assets/videos/; its size sets the cover size
    category: CATEGORY,
    title: "Fixing an Unreachable Search Field",
    subtitle: "Keyboard support",
    bg: "#E6B9A6", // pink
    fg: "#1F2328", // ink on pink: 8.92:1
    shape: "quarter",
  },
]
