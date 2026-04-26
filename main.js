/*
Example:
[3, 3]
[3-1, 3-2] = [2, 1]
[3-2, 3-1] = [1, 2]

[3-1, 3+2] = [2, 5]
[3-2, 3+1] = [1, 4]

[3+1, 3-2] = [4, 1]
[3+2, 3-1] = [5, 2]

[3+1, 3+2] = [4, 5]
[3+2, 3+1] = [5, 4]
*/

function include(arr, target) {
  const [tx, ty] = target;
  let found = false;
  arr.forEach(item => {
    const [x, y] = item;
    if (x === tx && y === ty) found = true;
  });
  return found;
}

function found(node, target) {
  const [x, y] = node;
  const [tx, ty] = target;
  return (x === tx && y === ty);
}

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
  // Implement path reconstruction
  const visited = [];
  const queue = [start];
  let bread = {};

  while(queue.length > 0) {
    const curr = queue.shift();
    
    if(include(visited, curr)) continue;
    visited.push(curr);

    if (found(curr, end)) {
      const path = [end];
      let crumb = bread[end.join()];
      while(crumb !== start.join()) {
        crumb = crumb.split(',');
        path.push([+crumb[0], +crumb[1]]);
        crumb = bread[crumb];
      }
      crumb = crumb.split(',');
      path.push([+crumb[0], +crumb[1]]);
      console.log(`You made it in ${path.length - 1} moves! Here's your path:`);
      return path.reverse();
    }

    const moves = nextMoves(curr);
    moves.forEach(move => {
      if(valid(move)) {
        queue.push(move);
        const temp = move.join();
        if (!bread[temp])
          bread[temp] = curr.join();
      }
    });
  }
}

console.log(knightMoves([3, 3], [4, 3]));
// [[3, 3], [4, 5], [2, 4], [4, 3]]
