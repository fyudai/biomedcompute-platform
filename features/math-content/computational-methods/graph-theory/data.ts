import type { ChapterDefinition } from "../../types"

export const graphTheoryData: ChapterDefinition[] = [
    {
        id: "graph-fundamentals",
        title: "Graph Fundamentals",
        lectures: [
            { id: "graphs-and-representations", title: "Graphs and representations" },
            { id: "degree-and-adjacency", title: "Degree and adjacency" },
            { id: "paths-and-connectivity", title: "Paths and connectivity" },
        ],
    },
    {
        id: "graph-matrices",
        title: "Graph Matrices",
        lectures: [
            { id: "adjacency-and-laplacian-matrices", title: "Adjacency and Laplacian matrices" },
            { id: "spectral-graph-theory", title: "Spectral graph theory" },
            { id: "random-walks-on-graphs", title: "Random walks on graphs" },
        ],
    },
    {
        id: "graph-algorithms",
        title: "Graph Algorithms",
        lectures: [
            { id: "traversal-bfs-and-dfs", title: "Traversal: BFS and DFS" },
            { id: "shortest-paths", title: "Shortest paths" },
            { id: "centrality-measures", title: "Centrality measures" },
        ],
    },
    {
        id: "biological-networks",
        title: "Biological Networks",
        lectures: [
            { id: "community-detection", title: "Community detection" },
            { id: "protein-protein-interaction-networks", title: "Protein–protein interaction networks" },
            { id: "graph-neural-network-intuition", title: "Graph neural network intuition" },
        ],
    },
]
