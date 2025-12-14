import type { AdjacencyMatrixGraph } from "./types";

// for a DAG, there is at least one vertex with in-degree 0
// when there is a cycle, all vertices have in-degree >= 1
const getMinInDegreeVertex = (
  graph: AdjacencyMatrixGraph,
  visitedVertices: Set<number>
): {
  vertexIndex: number | undefined;
  degree: number;
} => {
  const inDegrees = new Array<number>(graph.length).fill(0);

  for (
    let fromVertexIndex = 0;
    fromVertexIndex < graph.length;
    fromVertexIndex++
  ) {
    if (visitedVertices.has(fromVertexIndex)) {
      continue;
    }
    for (let toVertexIndex = 0; toVertexIndex < graph.length; toVertexIndex++) {
      if (visitedVertices.has(toVertexIndex)) {
        continue;
      }
      if (graph[fromVertexIndex][toVertexIndex] === 1) {
        inDegrees[toVertexIndex]++;
      }
    }
  }

  let minInDegree = Infinity;
  let minInDegreeVertex: number | undefined = undefined;

  for (let vertexIndex = 0; vertexIndex < inDegrees.length; vertexIndex++) {
    if (
      inDegrees[vertexIndex] < minInDegree &&
      !visitedVertices.has(vertexIndex)
    ) {
      minInDegree = inDegrees[vertexIndex];
      minInDegreeVertex = vertexIndex;
    }
  }

  return { vertexIndex: minInDegreeVertex, degree: minInDegree };
};

/**
 *
 * @param graph
 * @description: build a linear order of the graph vertices such that for each vertex at index i,
 * all it's acenstors are at indexes < i
 * Useful for situation when we want to schedule, find an order that resolves dependencies, etc.
 * works only on Directed Acyclic Graphs (DAGs)
 * returns undefined if the graph has cycles (useful to detect if a graph is a DAG or not/ has cycles or not)
 */
const getTopologicalOrder = (
  graph: AdjacencyMatrixGraph
): Array<number> | undefined => {
  const order = new Array<number>();

  const clonedGraph = graph.map((row) => [...row]);

  const visitedVertices = new Set<number>();
  for (let i = 0; i < clonedGraph.length; i++) {
    const vertex = getMinInDegreeVertex(clonedGraph, visitedVertices);
    // If no vertex with in-degree 0 exists (or all visited), there's a cycle
    if (vertex.vertexIndex === undefined || vertex.degree > 0) {
      return undefined;
    }

    order.push(vertex.vertexIndex as number);
    for (
      let neighborIndex = 0;
      neighborIndex < clonedGraph.length;
      neighborIndex++
    ) {
      // remove all outgoing edges from the current vertex: removing the dependencies to the vertex that is already added to the order
      clonedGraph[vertex.vertexIndex!][neighborIndex] = 0;
    }
    visitedVertices.add(vertex.vertexIndex as number);
  }

  return order.length === clonedGraph.length ? order : undefined;
};

const topologicalSortKahnsAlgorithm = (
  graph: AdjacencyMatrixGraph
): Array<number> | undefined => {
  const verticesInDegrees = new Array<number>(graph.length).fill(0);
  for (
    let fromVertexIndex = 0;
    fromVertexIndex < graph.length;
    fromVertexIndex++
  ) {
    for (let toVertexIndex = 0; toVertexIndex < graph.length; toVertexIndex++) {
      if (graph[fromVertexIndex][toVertexIndex] === 1) {
        verticesInDegrees[toVertexIndex]++;
      }
    }
  }

  const queue: Array<number> = [];
  for (
    let vertexIndex = 0;
    vertexIndex < verticesInDegrees.length;
    vertexIndex++
  ) {
    if (verticesInDegrees[vertexIndex] === 0) {
      queue.push(vertexIndex); // enqueue
    }
  }

  let index = 0; // to keep track of number of added vertices to the topological order
  const topologicalOrder: Array<number> = [];
  while (queue.length > 0) {
    const vertexIndex = queue.shift() as number; // dequeue
    topologicalOrder.push(vertexIndex);
    index++;

    for (let neighborIndex = 0; neighborIndex < graph.length; neighborIndex++) {
      if (graph[vertexIndex][neighborIndex] === 1) {
        verticesInDegrees[neighborIndex]--;
        if (verticesInDegrees[neighborIndex] === 0) {
          queue.push(neighborIndex); // enqueue
        }
      }
    }
  }

  if (index !== graph.length) {
    // graph has a cycle
    return undefined;
  }

  return topologicalOrder;
};

const graph1 = [
  [0, 0, 1, 0, 0, 0], // v 1
  [0, 0, 1, 0, 0, 0], // v 2
  [0, 0, 0, 0, 1, 0], // v 3
  [0, 0, 0, 0, 1, 0], // v 4
  [0, 0, 0, 0, 0, 0], // v 5
  [0, 0, 0, 1, 1, 0], // v 6
];

const result1 = getTopologicalOrder(graph1);
console.log("**** graph 1 topological order is: ****");
console.log(result1);

const graph2 = [
  [0, 1, 1, 0, 0],
  [0, 0, 1, 1, 1],
  [0, 0, 0, 0, 1],
  [0, 0, 1, 0, 1],
  [0, 0, 0, 0, 0],
];

const result2 = getTopologicalOrder(graph2);
console.log("**** graph 2 topological order is: ****");
console.log(result2);

// Graph with a cycle
const graph3 = [
  [0, 1, 0, 0],
  [0, 0, 1, 0],
  [0, 0, 0, 1],
  [0, 1, 0, 0],
];

const result3 = getTopologicalOrder(graph3);
console.log("**** graph 3 topological order is: ****");
console.log(result3);

// Graph with a cycle
const graph4 = [
  [0, 1, 0],
  [0, 0, 1],
  [1, 0, 0],
];

const result4 = getTopologicalOrder(graph4);
console.log("**** graph 4 topological order is: ****");
console.log(result4);

console.log(
  "******************** Topological sort using Kahn's algorithm ********************"
);

const kahnResult1 = topologicalSortKahnsAlgorithm(graph1);
console.log("**** graph 1 topological order (Kahn's) is: ****");
console.log(kahnResult1);

const kahnResult2 = topologicalSortKahnsAlgorithm(graph2);
console.log("**** graph 2 topological order (Kahn's) is: ****");
console.log(kahnResult2);

const kahnResult3 = topologicalSortKahnsAlgorithm(graph3);
console.log("**** graph 3 topological order (Kahn's) is: ****");
console.log(kahnResult3);

const kahnResult4 = topologicalSortKahnsAlgorithm(graph4);
console.log("**** graph 4 topological order (Kahn's) is: ****");
console.log(kahnResult4);
