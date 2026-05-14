#include "GameEngine.h"

GameEngine::GameEngine(int width, int height) : grid(width, height) {
    // Spawn some zombies
    for (int i = 0; i < 5; ++i) {
        zombies.emplace_back(rand() % width, rand() % height);
    }
}

void GameEngine::update() {
    for (auto& zombie : zombies) {
        zombie.moveRandomly(grid);
    }
}

void GameEngine::setAlgorithm(std::unique_ptr<PathfindingAlgorithm> algo) {
    currentAlgorithm = std::move(algo);
}

void GameEngine::runSimulation(int startX, int startY, int endX, int endY) {
    if (!currentAlgorithm) return;
    
    Node* start = grid.getNode(startX, startY);
    Node* end = grid.getNode(endX, endY);
    
    if (start && end) {
        PathfindingResult result = currentAlgorithm->solve(grid, start, end);
        // In a real game engine, we would then step through this result
    }
}
