#ifndef ALGORITHMS_H
#define ALGORITHMS_H

#include "Grid.h"
#include <vector>
#include <queue>
#include <stack>
#include <cmath>
#include <chrono>

struct PathfindingResult {
    std::vector<Node*> path;
    std::vector<Node*> visitedNodes;
    long long executionTimeMs;
    int nodesVisitedCount;
    double pathLength;
};

class PathfindingAlgorithm {
public:
    virtual ~PathfindingAlgorithm() = default;
    virtual PathfindingResult solve(Grid& grid, Node* start, Node* end) = 0;

protected:
    double heuristic(Node* a, Node* b) {
        return std::abs(a->x - b->x) + std::abs(a->y - b->y); // Manhattan distance
    }
};

class Dijkstra : public PathfindingAlgorithm {
public:
    PathfindingResult solve(Grid& grid, Node* start, Node* end) override;
};

class AStar : public PathfindingAlgorithm {
public:
    PathfindingResult solve(Grid& grid, Node* start, Node* end) override;
};

class GreedyBestFirstSearch : public PathfindingAlgorithm {
public:
    PathfindingResult solve(Grid& grid, Node* start, Node* end) override;
};

class DFS : public PathfindingAlgorithm {
public:
    PathfindingResult solve(Grid& grid, Node* start, Node* end) override;
};

// Lecture specific algorithms
class HuffmanCoder {
public:
    struct HuffmanResult {
        std::string encoded;
        int originalSize;
        int compressedSize;
        double ratio;
    };
    HuffmanResult compress(const std::string& data);
};


#endif // ALGORITHMS_H
