// Picks a column count so the last row of a card grid is never a single
// orphan card. Prefers a count that divides the cards evenly, then one that
// leaves at least two cards in the last row. Returns null if nothing suits.
const pickColumns = (count, allowed) => {
  const fits = allowed.filter(c => c <= count)
  return (
    fits.find(c => count % c === 0) ?? fits.find(c => count % c !== 1) ?? null
  )
}

// For the homepage Selected work grid. Returns the two classes that main.css
// uses ("Selected work" section): --md-N applies from 48em, --lg-N from 75em.
export const getGridClasses = count => {
  // From 48em: 2 columns, or 1 if 2 would leave an orphan (3, 5, 7 cards).
  const midColumns = pickColumns(count, [2]) ?? 1
  // From 75em: the widest allowed count that leaves no orphan. If none does,
  // take the widest that fits rather than dropping to one column.
  const largeColumns = pickColumns(count, [4, 3, 2]) ?? 1
  return `projects-list--md-${midColumns} projects-list--lg-${largeColumns}`
}
