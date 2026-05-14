#ifndef NODE_H
#define NODE_H

#include <vector>
#include <limits>

struct Node {
    int x, y;
    bool isWall = false;
    bool isVisited = false;
    bool isPath = false;
    
    double gCost = std::numeric_limits<double>::infinity(); // Distance from start
    double hCost = 0; // Heuristic distance to end
    double fCost() const { return gCost + hCost; }
    
    Node* parent = nullptr;

    Node(int x, int y) : x(x), y(y) {}
    
    void reset() {
        isVisited = false;
        isPath = false;
        gCost = std::numeric_limits<double>::infinity();
        hCost = 0;
        parent = nullptr;
    }
};

#endif // NODE_H
