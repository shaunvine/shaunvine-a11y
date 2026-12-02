import React, { useState, useEffect, useRef } from "react"

// A collapsible transcript (the "disclosure" pattern): a button inside a
// heading toggles the panel. The heading is the <h2> and the button sits
// inside it, so screen reader users can still jump to it by heading.
//
// The "Read the full transcript" link on each finding page points at
// #transcript. A plain anchor would only scroll, so this component also opens
// the panel and moves keyboard focus to the toggle button when that link is
// used (a closed panel with focus left behind would be confusing).
const Transcript = ({ transcript }) => {
  const toggleRef = useRef(null)
  const [isOpen, setIsOpen] = useState(() => {
    if (typeof window !== "undefined") {
      return window.location.hash === "#transcript"
    }
    return false
  })

  useEffect(() => {
    if (window.location.hash === "#transcript") {
      setIsOpen(true)
    }

    // One click listener on the document, so it also works when the link is
    // used a second time (the hash does not change, so "hashchange" would not
    // fire). Enter on a focused link also counts as a click.
    const onClick = event => {
      const link = event.target.closest && event.target.closest("a")
      if (link && link.getAttribute("href") === "#transcript") {
        setIsOpen(true)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [])

  if (!transcript) return null

  return (
    <section
      className="finding-transcript"
      id="transcript"
      aria-label="Video transcript"
    >
      <h2 className="finding-transcript__heading">
        <button
          ref={toggleRef}
          type="button"
          className="finding-transcript__toggle"
          aria-expanded={isOpen}
          aria-controls="transcript-body"
          onClick={() => setIsOpen(prev => !prev)}
        >
          Full transcript
          <span className="finding-transcript__icon" aria-hidden="true">
            {isOpen ? "▲" : "▼"}
          </span>
        </button>
      </h2>

      <div
        id="transcript-body"
        className="finding-transcript__body"
        hidden={!isOpen}
      >
        <div className="finding-transcript__content">{transcript}</div>
      </div>
    </section>
  )
}

export default Transcript
