const input = '' // https://adventofcode.com/2026/day/1/input omitted for brevity

// Count each occurence in a map
const map = new Map()
input.split('\n').forEach(key => {
  if (map.has(key)) {
    const value = map.get(key)
    map.set(key, value + 1)
  } else {
    map.set(key, 1)
  }
})

const SOLUTION_STAR_1 =
  // Convert map with keys and values into sortable array
  [...map]
    // Sort by count DESC
    .sort(([, a], [, b]) => b - a)
    // Keep only 3 entries with highest count
    .slice(0, 3)
    // Parse to number then multiply each keys together
    .reduce((total, [key]) => total * parseInt(key, 10), 1)

const SOLUTION_STAR_2 =
  // Convert map with keys and values into sortable array
  [...map]
    // Sort by count ASC
    .sort(([, a], [, b]) => a - b)
    // Keep only 3 entries with highest count
    .slice(0, 3)
    // Parse to number then multiply each keys together
    .reduce((total, [key]) => total * parseInt(key, 10), 1)
