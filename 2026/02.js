const input = (await (async () => await (await fetch('https://adventofcode.com/2026/day/2/input')).text())())
  // Sanitize, remove final \n
  .trim()

const WAYPOINTS_PATTERN = "roygbv";

const getDistanceToNext = (target, totalDistance) => {
  // Create a looping new waypoint sample that starts at the previous waypoint
  const startIndex = totalDistance % WAYPOINTS_PATTERN.length;
  const newPattern = WAYPOINTS_PATTERN.repeat(2).substring(
    startIndex,
    startIndex + WAYPOINTS_PATTERN.length,
  );

  const distanceTo = newPattern.indexOf(target);

  // If distance to next target is 0, that means we went for a whole loop and return loop length instead
  if (distanceTo === 0) {
    return WAYPOINTS_PATTERN.length;
  }

  return distanceTo;
};

const getTotalDistanceFromSequence = (sequence) => {
  let distance = 0;

  sequence.forEach((target) => {
    distance += getDistanceToNext(target, distance);
  });

  return distance;
};

const findBestCandidate = (waypoint, candidates) => {
  // Find candidate with the greatest distance from waypoint
  let bestCandidate = undefined;
  let bestCandidateDistance = -1;
  let bestCandidateIndex = undefined;

  for (let j = 0; j < WAYPOINTS_PATTERN.length; j++) {
    const candidate = WAYPOINTS_PATTERN[j];
    const candidateIndex = candidates.indexOf(candidate);

    // Candidate does not exist in available commands, skip it
    if (candidateIndex === -1) {
      continue;
    }

    const distance = getDistanceToNext(
      candidate,
      WAYPOINTS_PATTERN.indexOf(waypoint),
    );

    // Candidate distance is not the greatest, skip it
    if (distance <= bestCandidateDistance) {
      continue;
    }

    bestCandidate = candidate;
    bestCandidateIndex = candidateIndex;
    bestCandidateDistance = distance;
  }

  if (bestCandidateIndex === undefined) {
    return null;
  }

  return {
    bestCandidateValue: bestCandidate,
    bestCandidateIndex,
  };
};

const SOLUTION_STAR_1 = getTotalDistanceFromSequence(input.split(""));

const SOLUTION_STAR_2 = (() => {
  const UNORDERED_COMMANDS = input.split("");

  // The robot starts at a red waypoint.
  let [currentWaypoint] = UNORDERED_COMMANDS.splice(
    UNORDERED_COMMANDS.indexOf("r"),
    1,
  );

  const ORDERED_COMMANDS = [currentWaypoint];

  for (let i = UNORDERED_COMMANDS.length - 1; i >= 0; i--) {
    const bestCandidate = findBestCandidate(
      currentWaypoint,
      UNORDERED_COMMANDS,
    );

    if (!bestCandidate) {
      continue;
    }

    const { bestCandidateValue, bestCandidateIndex } = bestCandidate;

    currentWaypoint = bestCandidateValue;

    ORDERED_COMMANDS.push(...UNORDERED_COMMANDS.splice(bestCandidateIndex, 1));
  }

  return getTotalDistanceFromSequence(ORDERED_COMMANDS);
})();
