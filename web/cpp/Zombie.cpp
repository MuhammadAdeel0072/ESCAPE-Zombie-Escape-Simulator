#include "Zombie.h"
#include "Grid.h"
#include <random>

void Zombie::moveRandomly(Grid& grid) {
    std::random_device rd;
    std::mt19937 gen(rd());
    std::uniform_int_distribution<int> dis(0, 3);
    
    int dx[] = {0, 0, 1, -1};
    int dy[] = {1, -1, 0, 0};
    
    int dir = dis(gen);
    int nx = x + dx[dir];
    int ny = y + dy[dir];
    
    Node* neighbor = grid.getNode(nx, ny);
    if (neighbor && !neighbor->isWall) {
        x = nx;
        y = ny;
    }
}
