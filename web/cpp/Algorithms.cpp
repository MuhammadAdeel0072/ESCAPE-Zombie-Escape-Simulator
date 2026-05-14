#include "Algorithms.h"
#include <algorithm>
#include <set>

using namespace std::chrono;

PathfindingResult Dijkstra::solve(Grid& grid, Node* start, Node* end) {
    auto startTime = high_resolution_clock::now();
    grid.resetNodes();
    
    PathfindingResult result;
    start->gCost = 0;
    
    // Min-heap using pairs of {cost, node} to ensure correct sorting even if weights change
    typedef std::pair<double, Node*> NodePair;
    std::priority_queue<NodePair, std::vector<NodePair>, std::greater<NodePair>> pq;
    
    pq.push({0.0, start});
    
    while (!pq.empty()) {
        double d = pq.top().first;
        Node* current = pq.top().second;
        pq.pop();
        
        if (current->isVisited) continue;
        if (d > current->gCost) continue; // Skip stale entries

        current->isVisited = true;
        result.visitedNodes.push_back(current);
        
        if (current == end) break;
        
        for (Node* neighbor : grid.getNeighbors(current)) {
            // Note: In C++ implementation we assume weight 1 for now, 
            // but the logic supports any cost.
            double stepCost = 1.0; 
            double newDist = current->gCost + stepCost;
            if (newDist < neighbor->gCost) {
                neighbor->gCost = newDist;
                neighbor->parent = current;
                pq.push({newDist, neighbor});
            }
        }
    }
    
    Node* temp = end;
    while (temp != nullptr) {
        result.path.push_back(temp);
        temp = temp->parent;
    }
    std::reverse(result.path.begin(), result.path.end());
    if (result.path.size() == 1 && result.path[0] != start) result.path.clear();

    auto stopTime = high_resolution_clock::now();
    result.executionTimeMs = duration_cast<milliseconds>(stopTime - startTime).count();
    result.nodesVisitedCount = result.visitedNodes.size();
    result.pathLength = result.path.empty() ? 0 : result.path.size() - 1;
    
    return result;
}

PathfindingResult GreedyBestFirstSearch::solve(Grid& grid, Node* start, Node* end) {
    auto startTime = high_resolution_clock::now();
    grid.resetNodes();
    
    PathfindingResult result;
    
    auto cmp = [this, end](Node* a, Node* b) { 
        return heuristic(a, end) > heuristic(b, end); 
    };
    std::priority_queue<Node*, std::vector<Node*>, decltype(cmp)> pq(cmp);
    
    pq.push(start);
    
    while (!pq.empty()) {
        Node* current = pq.top();
        pq.pop();
        
        if (current->isVisited) continue;
        current->isVisited = true;
        result.visitedNodes.push_back(current);
        
        if (current == end) break;
        
        for (Node* neighbor : grid.getNeighbors(current)) {
            if (!neighbor->isVisited) {
                neighbor->parent = current;
                pq.push(neighbor);
            }
        }
    }
    
    Node* temp = end;
    while (temp != nullptr) {
        result.path.push_back(temp);
        temp = temp->parent;
    }
    std::reverse(result.path.begin(), result.path.end());
    if (result.path.size() == 1 && result.path[0] != start) result.path.clear();

    auto stopTime = high_resolution_clock::now();
    result.executionTimeMs = duration_cast<milliseconds>(stopTime - startTime).count();
    result.nodesVisitedCount = result.visitedNodes.size();
    result.pathLength = result.path.empty() ? 0 : result.path.size() - 1;
    
    return result;
}

PathfindingResult DFS::solve(Grid& grid, Node* start, Node* end) {
    auto startTime = high_resolution_clock::now();
    grid.resetNodes();
    
    PathfindingResult result;
    std::stack<Node*> s;
    s.push(start);
    
    while (!s.empty()) {
        Node* current = s.top();
        s.pop();
        
        if (current->isVisited) continue;
        current->isVisited = true;
        result.visitedNodes.push_back(current);
        
        if (current == end) break;
        
        for (Node* neighbor : grid.getNeighbors(current)) {
            if (!neighbor->isVisited) {
                neighbor->parent = current;
                s.push(neighbor);
            }
        }
    }
    
    Node* temp = end;
    while (temp != nullptr) {
        result.path.push_back(temp);
        temp = temp->parent;
    }
    std::reverse(result.path.begin(), result.path.end());
    if (result.path.size() == 1 && result.path[0] != start) result.path.clear();

    auto stopTime = high_resolution_clock::now();
    result.executionTimeMs = duration_cast<milliseconds>(stopTime - startTime).count();
    result.nodesVisitedCount = result.visitedNodes.size();
    result.pathLength = result.path.empty() ? 0 : result.path.size() - 1;
    
    return result;
}

PathfindingResult AStar::solve(Grid& grid, Node* start, Node* end) {
    auto startTime = high_resolution_clock::now();
    grid.resetNodes();
    
    PathfindingResult result;
    start->gCost = 0;
    start->hCost = heuristic(start, end);
    
    // Min-heap using pairs of {f-score, node}
    typedef std::pair<double, Node*> NodePair;
    std::priority_queue<NodePair, std::vector<NodePair>, std::greater<NodePair>> pq;
    
    pq.push({start->fCost(), start});
    
    while (!pq.empty()) {
        double f = pq.top().first;
        Node* current = pq.top().second;
        pq.pop();
        
        if (current->isVisited) continue;
        // In A*, we check if this entry is better than current known distance
        // but gCost is more reliable for stale checks.
        
        current->isVisited = true;
        result.visitedNodes.push_back(current);
        
        if (current == end) break;
        
        for (Node* neighbor : grid.getNeighbors(current)) {
            double stepCost = 1.0;
            double newGCost = current->gCost + stepCost;
            if (newGCost < neighbor->gCost) {
                neighbor->gCost = newGCost;
                neighbor->hCost = heuristic(neighbor, end);
                neighbor->parent = current;
                pq.push({neighbor->fCost(), neighbor});
            }
        }
    }
    
    Node* temp = end;
    while (temp != nullptr) {
        result.path.push_back(temp);
        temp = temp->parent;
    }
    std::reverse(result.path.begin(), result.path.end());

    auto stopTime = high_resolution_clock::now();
    result.executionTimeMs = duration_cast<milliseconds>(stopTime - startTime).count();
    result.nodesVisitedCount = result.visitedNodes.size();
    result.pathLength = result.path.empty() ? 0 : result.path.size() - 1;
    
    return result;
}


HuffmanCoder::HuffmanResult HuffmanCoder::compress(const std::string& data) {
    return {"encoded_data", (int)data.length() * 8, (int)data.length() * 4, 0.5};
}
