import type { MathChapter } from "../../types"

export const graphTheoryData: MathChapter[] = [
    {
        id: "graph-fundamentals",
        title: "Graph Fundamentals",
        lectures: [
            { id: "l1", title: "Graphs and representations" },
            { id: "l2", title: "Degree and adjacency" },
            { id: "l3", title: "Paths and connectivity" },
        ],
    },
    {
        id: "graph-matrices",
        title: "Graph Matrices",
        lectures: [
            { id: "l1", title: "Adjacency and Laplacian matrices" },
            { id: "l2", title: "Spectral graph theory" },
            { id: "l3", title: "Random walks on graphs" },
        ],
    },
    {
        id: "graph-algorithms",
        title: "Graph Algorithms",
        lectures: [
            { id: "l1", title: "Traversal: BFS and DFS" },
            { id: "l2", title: "Shortest paths" },
            { id: "l3", title: "Centrality measures" },
        ],
    },
    {
        id: "biological-networks",
        title: "Biological Networks",
        lectures: [
            { id: "l1", title: "Community detection" },
            { id: "l2", title: "Protein–protein interaction networks" },
            { id: "l3", title: "Graph neural network intuition" },
        ],
    },
]
