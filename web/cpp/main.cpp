#include <iostream>
#include "Grid.h"
#include "Algorithms.h"

int main() {
    std::cout << "--- ESCAPE Logic Core ---" << std::endl;
    
    Grid grid(20, 20);
    grid.generateRandomMaze(0.2f);
    
    Node* start = grid.getNode(0, 0);
    Node* end = grid.getNode(19, 19);
    
    // Ensure start and end aren't walls
    start->isWall = false;
    end->isWall = false;
    
    Dijkstra dijkstra;
    PathfindingResult result = dijkstra.solve(grid, start, end);
    
    std::cout << "Algorithm: Dijkstra" << std::endl;
    std::cout << "Execution Time: " << result.executionTimeMs << "ms" << std::endl;
    std::cout << "Nodes Visited: " << result.nodesVisitedCount << std::endl;
    std::cout << "Path Length: " << result.pathLength << std::endl;
    
    if (result.path.empty()) {
        std::cout << "Status: No path found!" << std::endl;
    } else {
        std::cout << "Status: Success!" << std::endl;
    }
    
    return 0;
}
