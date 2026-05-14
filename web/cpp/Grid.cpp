#include "Grid.h"
#include <memory>
#include <random>
#include <algorithm>

Grid::Grid(int width, int height) : width(width), height(height) {
    nodes.resize(height);
    for (int y = 0; y < height; ++y) {
        for (int x = 0; x < width; ++x) {
            nodes[y].push_back(std::make_unique<Node>(x, y));
        }
    }
}

void Grid::generateRandomMaze(float wallProbability) {
    std::random_device rd;
    std::mt19937 gen(rd());
    std::uniform_real_distribution<float> dis(0.0, 1.0);

    for (int y = 0; y < height; ++y) {
        for (int x = 0; x < width; ++x) {
            nodes[y][x]->isWall = (dis(gen) < wallProbability);
        }
    }
}

void Grid::resetNodes() {
    for (int y = 0; y < height; ++y) {
        for (int x = 0; x < width; ++x) {
            nodes[y][x]->reset();
        }
    }
}

Node* Grid::getNode(int x, int y) {
    if (x >= 0 && x < width && y >= 0 && y < height) {
        return nodes[y][x].get();
    }
    return nullptr;
}

std::vector<Node*> Grid::getNeighbors(Node* node) {
    std::vector<Node*> neighbors;
    int dx[] = {0, 0, 1, -1};
    int dy[] = {1, -1, 0, 0};

    for (int i = 0; i < 4; ++i) {
        Node* neighbor = getNode(node->x + dx[i], node->y + dy[i]);
        if (neighbor && !neighbor->isWall) {
            neighbors.push_back(neighbor);
        }
    }
    return neighbors;
}
