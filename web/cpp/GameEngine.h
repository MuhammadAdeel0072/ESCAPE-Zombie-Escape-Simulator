#ifndef GAMEENGINE_H
#define GAMEENGINE_H

#include "Grid.h"
#include "Algorithms.h"
#include "Zombie.h"
#include <vector>
#include <memory>

class GameEngine {
public:
    GameEngine(int width, int height);
    
    void update();
    void setAlgorithm(std::unique_ptr<PathfindingAlgorithm> algo);
    void runSimulation(int startX, int startY, int endX, int endY);

    Grid& getGrid() { return grid; }
    const std::vector<Zombie>& getZombies() const { return zombies; }

private:
    Grid grid;
    std::vector<Zombie> zombies;
    std::unique_ptr<PathfindingAlgorithm> currentAlgorithm;
    bool isRunning = false;
};

#endif // GAMEENGINE_H
