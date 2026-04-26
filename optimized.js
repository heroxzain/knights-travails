function valid(move) {
  const [x, y] = move;
  if (x >= 0 && x < 8 && y >= 0 && y < 8) return true;
  return false;
}

function nextMoves(node) {
  const [x, y] = node;
  return [
    [x-1, y-2],
    [x-2, y-1],

    [x-1, y+2],
    [x-2, y+1],

    [x+1, y-2],
    [x+2, y-1],

    [x+1, y+2],
    [x+2, y+1],
  ]
}

function knightMoves(start, end) {
  const queue = [start];
  const visited = new Set();
  const breadcrumbs = new Map(); // Maps { "targetNode" -> "sourceNode" }

  visited.add(start.toString());

  while (queue.length > 0) {
    const curr = queue.shift();

    // 1. Check if we reached the end
    if (curr[0] === end[0] && curr[1] === end[1]) {
      const path = [];
      let currentStr = end.toString();
      
      // Trace back the breadcrumbs
      while (currentStr) {
        path.push(currentStr.split(',').map(Number)); // Convert "x,y" back to [x,y]
        currentStr = breadcrumbs.get(currentStr);
      }
      
      const finalPath = path.reverse();
      console.log(`You made it in ${finalPath.length - 1} moves! Here's your path:`);
      return finalPath;
    }

    // 2. Generate moves and log breadcrumbs
    const moves = nextMoves(curr);
    moves.forEach(move => {
      const moveStr = move.toString();
      
      if (valid(move) && !visited.has(moveStr)) {
        visited.add(moveStr);
        queue.push(move);
        breadcrumbs.set(moveStr, curr.toString()); // "I arrived at moveStr from curr"
      }
    });
  }
}

console.log(knightMoves([3, 3], [4, 3]));
// [[3, 3], [4, 5], [2, 4], [4, 3]]
