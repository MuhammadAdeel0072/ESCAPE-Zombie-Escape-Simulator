#ifndef GRID_H
#define GRID_H

#include <vector>
#include <memory>
#include "Node.h"

class Grid {
public:
    Grid(int width, int height);
    ~Grid() = default;

    void generateRandomMaze(float wallProbability);
    void resetNodes();
    
    Node* getNode(int x, int y);
    std::vector<Node*> getNeighbors(Node* node);
    
    int getWidth() const { return width; }
    int getHeight() const { return height; }

private:
    int width, height;
    std::vector<std::vector<std::unique_ptr<Node>>> nodes;
};

#endif // GRID_H
