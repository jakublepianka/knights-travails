const visitedCoords = [];
const tree = [];

function knightMoves(startCoords = [0, 0], endCoords = [7, 7]) {
  if (isOutOfBounds(startCoords) || isOutOfBounds(endCoords)) throw new Error("Out of bounds");
  const queue = [];
  queue.push([startCoords, getPossibleMoves(startCoords)[0]]);
  addToVisited(queue[0]);

  while (queue.length > 0) {
    let currentCoords = queue[0][1];

    for (let moveCoords of getPossibleMoves(currentCoords)){      
      if (isVisited(moveCoords)) continue;
      let nextCoords = [currentCoords, moveCoords]; 
      queue.push(nextCoords)
      addToVisited(nextCoords);
      if (moveCoords[0] === endCoords[0] && moveCoords[1] === endCoords[1]) {
        let shortestPath = getShortestPath(visitedCoords, startCoords, nextCoords).slice(2).flat(1);
        for (let i = 0; i < shortestPath.length; i++) {
          for (let j = i+1; j < shortestPath.length; j++){
            if (shortestPath[i][0] === shortestPath[j][0] && shortestPath[i][1] === shortestPath[j][1]){
              shortestPath.splice(j, 1);
            }
          }
        }
        return shortestPath;
      };
    }
    
    queue.shift();
  }
  
  throw new Error("coords not found");
}

function getShortestPath(arrOfLinks, startCoords, currentCoords){
  if (currentCoords[1][0] === startCoords[0] && currentCoords[1][1] === startCoords[1]){
    return currentCoords;
  }

  for (let i = 0; i < arrOfLinks.length; i++){
    if (currentCoords[0][0] === arrOfLinks[i][1][0] && currentCoords[0][1] === arrOfLinks[i][1][1]){
      return [...getShortestPath(arrOfLinks, startCoords, arrOfLinks[i]), currentCoords];
    }
  }
}

function addToVisited(coords){
  visitedCoords.push(coords);
}

function isVisited(coords){
  for (let i = 0; i < visitedCoords.length; i++){
    if (
      visitedCoords[i][1][0] === coords[0] &&
      visitedCoords[i][1][1] === coords[1]
    ) return true;
  }
  
  return false;
}

function getPossibleMoves(coords){
  let arr = [];
  let xArr = [-2, -2, 2, 2, -1, -1, 1, 1];
  let yArr = [-1, 1, -1, 1, -2, 2, -2, 2];

  for (let i = 0; i < xArr.length; i++){
    let subArr = [coords[0] + xArr[i], coords[1] + yArr[i]];
    if (isOutOfBounds(subArr)) continue;
    arr.push(subArr);
  }

  return arr;
}

function isOutOfBounds(coords){
  for (let num of coords){
    if (num < 0 || num > 7) return true;
  }
  return false;
}

console.log(knightMoves([0,0], [7,7]));

