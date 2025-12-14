import type { AdjacencyMatrixGraph } from "./types.ts";

/**
 * works on a directed graph represented as an adjacency matrix
 * @param graph
 * @description: returns an array of the detected cycles graph nodes (indexes of nodes in the adjacency matrix)
 */
const directedGraphHasCycle = (
  graph: AdjacencyMatrixGraph
): Array<number> | undefined => {
  for (let vertexIndex = 0; vertexIndex < graph.length; vertexIndex++) {
    const visitedVertex = new Set<number>();
    const stack: Array<number> = [vertexIndex];
    const poppedVertexIndexes: number[] = [];
    while (stack.length > 0) {
      const currentVertexIndex = stack.pop() as number;
      poppedVertexIndexes.push(currentVertexIndex);
      if (visitedVertex.has(currentVertexIndex)) {
        // means we found a cycle: Backtrack on poppedVertexIndexes to find the full cycle path
        console.log("we've found a cycle at vertex:", currentVertexIndex);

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
  }

  return undefined;
};
// TODO: this version is naive it temrms of complexity (): we can optimize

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
console.log("**** graph 1 detected cycle is: ****");
console.log(result1);

const graph2 = [
  [0, 1, 0, 0, 0], // 0
  [0, 0, 0, 0, 0], // 1
  [0, 0, 0, 1, 0], // 2
  [0, 0, 0, 0, 1], // 3
  [0, 0, 1, 0, 0], // 4
];

const result2 = directedGraphHasCycle(graph2);
console.log("**** graph 2 detected cycle is: ****");
console.log(result2);

const falsePositive = [
  [0, 0, 0, 0],
  [1, 0, 0, 0],
  [0, 1, 0, 0],
  [0, 1, 0, 0],
];

const result3 = directedGraphHasCycle(falsePositive);
console.log("**** graph 3 detected cycle is: ****");
console.log(result3);
