# ESCAPE – Zombie Escape Simulator

ESCAPE is a high-performance pathfinding visualization tool and zombie escape simulator. It demonstrates various search algorithms in a dynamic environment where "zombies" act as mobile obstacles or high-cost terrain.

## 🚀 Features

- **Real-time Pathfinding**: Visualize how different algorithms navigate the grid in real-time.
- **Zombie AI**: Randomly moving zombies that increase the "cost" of nodes they occupy, forcing algorithms to adapt.
- **Multiple Algorithms**:
  - **Dijkstra**: Guaranteed shortest weighted path.
  - **A***: Fast, heuristic-driven search.
  - **Greedy Best-First**: Extremely fast goal-seeking behavior.
  - **DFS**: Exhaustive brute-force exploration.
- **Map Generation**: Generate random obstacles and mazes to test algorithm efficiency.
- **Performance Analytics**: Track execution time, node visits, and path length.
- **Data Compression**: Uses Greedy Huffman Coding to simulate path data compression for transmission.

## 🛠️ Technology Stack

- **Frontend**: Vanilla HTML5, CSS3 (Modern Glassmorphism Design), and JavaScript.
- **Backend Core**: C++17 for high-performance grid logic and algorithm implementations.
- **Build System**: CMake 3.10+.

## 📂 Project Structure

- `web/`: Contains the frontend interface (`index.html`, `style.css`, `app.js`).
- `src/cpp/`: Contains the C++ logic core.
  - `Algorithms.h/cpp`: Implementation of pathfinding and compression logic.
  - `Grid.h/cpp`: Grid management and node structure.
  - `GameEngine.h/cpp`: Simulation loop and zombie behavior.
  - `main.cpp`: Entry point for the C++ logic core.

## ⚙️ Building the C++ Core

To build the logic core separately:

```bash
mkdir build
cd build
cmake ..
cmake --build .
```

## 🎮 How to Use

1. Open `web/index.html` in any modern web browser.
2. Select an **Algorithm** from the left sidebar.
3. Use **Random Obstacles** to generate a new map or click on the grid to toggle walls manually.
4. Adjust the **Simulation Speed** as needed.
5. Click **START SIMULATION** to watch the escape path being calculated.
6. Review the **Performance Analysis** and **Huffman Compression** stats on the right.

## ⚖️ License

This project is developed for educational purposes as part of an Advanced Network Analysis (ANA) course.
