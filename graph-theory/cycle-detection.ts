type AdjacencyMatrixGraph = Array<Array<number>>;

/**
 * works on a directed graph represented as an adjacency matrix
 * @param graph
 * @description: returns an array of the detected cycles graph nodes (indexes of nodes in the adjacency matrix)
 */
const directedGraphHasCycle = (
  graph: AdjacencyMatrixGraph
): Array<number> | undefined => {
  const visitedVertex = new Set<number>();
  const stack: Array<number> = [];

  // find the starting vertexes (with no incoming edges)
  for (let vertexIndex = 0; vertexIndex < graph.length; vertexIndex++) {
    stack.push(vertexIndex);
  }

  const poppedVertexIndexes: number[] = [];
  while (stack.length > 0) {
    const currentVertexIndex = stack.pop() as number;
    poppedVertexIndexes.push(currentVertexIndex);
    if (visitedVertex.has(currentVertexIndex)) {
      // means we found a cycle: Backtrack on poppedVertexIndexes to find the full cycle path

      let pathVertexIndex = poppedVertexIndexes.pop() as number;
      const cyclePath = [pathVertexIndex];
      for (let i = poppedVertexIndexes.length - 1; i >= 0; i--) {
        const ancestorVertexIndex = poppedVertexIndexes[i];
        if (graph[ancestorVertexIndex][pathVertexIndex] === 1) {
          cyclePath.unshift(ancestorVertexIndex);
          pathVertexIndex = ancestorVertexIndex;
          if (ancestorVertexIndex === cyclePath[cyclePath.length - 1]) {
            return cyclePath;
          }
        }
      }
    }
    visitedVertex.add(currentVertexIndex);

    // DFS traversal
    const neighborVertexes = graph[currentVertexIndex!];
    neighborVertexes.forEach((isConnected, neighborIndex) => {
      if (isConnected === 1) {
        stack.push(neighborIndex);
      }
    });
  }

  return undefined;
};

const graph1 = [
  [0, 0, 0, 1, 0, 0, 0], // 0
  [0, 0, 0, 0, 1, 0, 0], // 1
  [0, 0, 0, 0, 1, 0, 0], // 2
  [0, 0, 0, 0, 0, 1, 0], // 3
  [0, 0, 0, 0, 0, 1, 1], // 4
  [0, 0, 1, 0, 0, 0, 0], // 5
  [0, 0, 0, 0, 0, 0, 0], // 6
];

const result1 = directedGraphHasCycle(graph1);
console.log("**** graph 1 detected cycle ****");
console.log(result1);

const graph2 = [
  [0, 1, 0, 0, 0], // 0
  [0, 0, 0, 0, 0], // 1
  [0, 0, 0, 1, 0], // 2
  [0, 0, 0, 0, 1], // 3
  [0, 0, 1, 0, 0], // 4
];

const result2 = directedGraphHasCycle(graph2);
console.log("**** graph 2 detected cycle ****");
console.log(result2);
