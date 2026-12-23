/** Adds what was typed ("Bow, Hackney") to the areas, without doubles. */
export function addAreas(areas, text) {
  const next = [...areas]
  for (const area of text.split(',').map((part) => part.trim()).filter(Boolean)) {
    if (!next.some((known) => known.toLowerCase() === area.toLowerCase())) next.push(area)
  }
  return next
}
