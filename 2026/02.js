const input = (await (async () => await (await fetch('https://adventofcode.com/2026/day/2/input')).text())())
  // Sanitize, remove final \n
  .trim()

const WAYPOINTS_PATTERN = "roygbv"

const getDistanceToNext = (target, totalDistance) => {
    // Create a looping new waypoint sample that starts at the previous waypoint
    const startIndex = totalDistance % WAYPOINTS_PATTERN.length
    const newPattern = WAYPOINTS_PATTERN.repeat(2).substring(startIndex, startIndex + WAYPOINTS_PATTERN.length)

    const distanceTo = newPattern.indexOf(target)

    // If distance to next target is 0, that means we went for a whole loop and return loop length instead
    if (distanceTo === 0) {
        return WAYPOINTS_PATTERN.length
    }
    
    return distanceTo
}

const SOLUTION_STAR_1 = (() => {
  let distance = 0
  
  input.split('').forEach(target => {
    distance += getDistanceToNext(target, distance)
  })
  
  return distance
})()
