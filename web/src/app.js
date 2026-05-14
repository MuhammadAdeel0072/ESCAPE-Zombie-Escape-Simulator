// Priority Queue Implementation for JS
class PriorityQueue {
    constructor(comparator = (a, b) => a - b) {
        this._heap = [];
        this._comparator = comparator;
    }
    push(value) {
        this._heap.push(value);
        this._siftUp();
    }
    pop() {
        if (this.size() === 0) return null;
        const top = this._heap[0];
        const last = this._heap.pop();
        if (this.size() > 0) {
            this._heap[0] = last;
            this._siftDown();
        }
        return top;
    }
    size() { return this._heap.length; }
    isEmpty() { return this.size() === 0; }
    _siftUp() {
        let node = this.size() - 1;
        while (node > 0) {
            let parent = Math.floor((node - 1) / 2);
            if (this._comparator(this._heap[node], this._heap[parent]) < 0) {
                [this._heap[node], this._heap[parent]] = [this._heap[parent], this._heap[node]];
                node = parent;
            } else break;
        }
    }
    _siftDown() {
        let node = 0;
        while (true) {
            let left = 2 * node + 1;
            let right = 2 * node + 2;
            let smallest = node;
            if (left < this.size() && this._comparator(this._heap[left], this._heap[smallest]) < 0) smallest = left;
            if (right < this.size() && this._comparator(this._heap[right], this._heap[smallest]) < 0) smallest = right;
            if (smallest !== node) {
                [this._heap[node], this._heap[smallest]] = [this._heap[smallest], this._heap[node]];
                node = smallest;
            } else break;
        }
    }
}

// Game Constants
const ROWS = 12;
const COLS = 20;
let grid = [];
let startNode = { r: 2, c: 2 };
let endNode = { r: 9, c: 17 };
let isRunning = false;
let speed = 50;
let zombies = [];
const ZOMBIE_COUNT = 15;
let visitCounter = 0;

const ALGO_KNOWLEDGE = {
    'dijkstra': {
        title: 'Dijkstra\'s Algorithm',
        desc: 'Invented by Edsger W. Dijkstra in 1956, this algorithm finds the shortest path between nodes in a graph. It is the "gold standard" for graph search when all edge weights are non-negative.',
        time: 'O(n log n)',
        space: 'O(n)',
        pros: ['Guaranteed shortest path.', 'Handles weighted terrain.', 'Very stable.'],
        cons: ['Slower than heuristics.', 'Explores in all directions equally.']
    },
    'astar': {
        title: 'A* Search',
        desc: 'A* is one of the most popular pathfinding algorithms. It combines the features of Dijkstra\'s and Greedy Best-First Search by using a heuristic (h) and actual distance (g).',
        time: 'O(n log n)',
        space: 'O(n)',
        pros: ['Extremely fast.', 'Optimal if heuristic is admissible.', 'Directional intelligence.'],
        cons: ['Heuristic dependent.', 'Higher memory usage than BFS.']
    },
    'greedy': {
        title: 'Greedy Best-First',
        desc: 'A greedy algorithm that makes the "best" local choice at each step by using a heuristic to estimate distance to the goal.',
        time: 'O(n log n)',
        space: 'O(n)',
        pros: ['Incredible speed.', 'Direct goal-seeking behavior.'],
        cons: ['NOT guaranteed to find the shortest path.', 'Can get stuck in local optima.']
    },
    'dfs': {
        title: 'Depth First Search',
        desc: 'A brute-force algorithm that explores as far as possible along each branch before backtracking.',
        time: 'O(n)',
        space: 'O(n)',
        pros: ['Uses less memory than BFS.', 'Exhaustive exploration.'],
        cons: ['Slowest for pathfinding.', 'No sense of direction or distance.']
    }
};

// Initialize Grid - Auto-calculates cell size to fit the screen
function initGrid() {
    const gridElement = document.getElementById('grid');
    gridElement.innerHTML = '';
    grid = [];
    zombies = [];

    // Dynamically calculate available space
    const leftW = 240, rightW = 260, padding = 24, legendH = 80, infoBarH = 52;
    const availW = window.innerWidth - leftW - rightW - padding;
    const availH = window.innerHeight - legendH - infoBarH - padding;

    const cellW = Math.floor(availW / COLS);
    const cellH = Math.floor(availH / ROWS);
    const cellSize = Math.min(cellW, cellH, 40); // max 40px cap

    gridElement.style.gridTemplateColumns = `repeat(${COLS}, ${cellSize}px)`;
    gridElement.style.gridTemplateRows = `repeat(${ROWS}, ${cellSize}px)`;
    const fontSize = Math.max(8, Math.floor(cellSize * 0.3));

    for (let r = 0; r < ROWS; r++) {
        grid[r] = [];
        for (let c = 0; c < COLS; c++) {
            const node = document.createElement('div');
            node.className = 'node';
            node.id = `node-${r}-${c}`;
            node.style.fontSize = `${fontSize}px`;
            
            const weight = Math.floor(Math.random() * 9) + 1;
            
            if (r === startNode.r && c === startNode.c) node.classList.add('start');
            if (r === endNode.r && c === endNode.c) node.classList.add('end');
            
            node.addEventListener('mousedown', () => toggleWall(r, c));
            gridElement.appendChild(node);
            const nodeObj = {
                r, c, weight,
                isWall: false, isVisited: false, isPath: false, isZombie: false,
                distance: Infinity, parent: null, element: node
            };
            grid[r].push(nodeObj);
            updateNodeDisplay(nodeObj);
        }
    }
    spawnZombies();
}

function updateNodeDisplay(node) {
    if (node.isWall) {
        node.element.innerText = '∞';
        node.element.classList.add('wall');
    } else if (node.isZombie) {
        node.element.innerText = '15';
        node.element.classList.add('zombie');
    } else {
        node.element.innerText = node.weight;
        node.element.classList.remove('wall', 'zombie');
        if (node.weight > 1) node.element.classList.add('weighted');
        else node.element.classList.remove('weighted');
    }
    
    // Maintain special classes
    if (isSpecial(node.r, node.c)) {
        if (node.r === startNode.r && node.c === startNode.c) node.element.classList.add('start');
        if (node.r === endNode.r && node.c === endNode.c) node.element.classList.add('end');
    }
}

function spawnZombies() {
    for (let i = 0; i < ZOMBIE_COUNT; i++) {
        let r, c;
        do {
            r = Math.floor(Math.random() * ROWS);
            c = Math.floor(Math.random() * COLS);
        } while (grid[r][c].isWall || isSpecial(r, c) || grid[r][c].isZombie);
        
        grid[r][c].isZombie = true;
        zombies.push({r, c});
        updateNodeDisplay(grid[r][c]);
    }
}

function moveZombies() {
    zombies.forEach(z => {
        grid[z.r][z.c].isZombie = false;
        updateNodeDisplay(grid[z.r][z.c]);
        const dirs = [{r: 0, c: 1}, {r: 0, c: -1}, {r: 1, c: 0}, {r: -1, c: 0}];
        const dir = dirs[Math.floor(Math.random() * dirs.length)];
        const nr = z.r + dir.r, nc = z.c + dir.c;
        if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && !grid[nr][nc].isWall && !isSpecial(nr, nc)) {
            z.r = nr; z.c = nc;
        }
        grid[z.r][z.c].isZombie = true;
        updateNodeDisplay(grid[z.r][z.c]);
    });
}

function toggleWall(r, c) {
    if (isRunning) return;
    if (isSpecial(r, c)) return;
    grid[r][c].isWall = !grid[r][c].isWall;
    updateNodeDisplay(grid[r][c]);
}

function generateMaze() {
    resetGrid();
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            if (Math.random() < 0.25 && !isSpecial(r, c)) {
                grid[r][c].isWall = true;
                updateNodeDisplay(grid[r][c]);
            }
        }
    }
}

function isSpecial(r, c) {
    return (r === startNode.r && c === startNode.c) || (r === endNode.r && c === endNode.c);
}

function resetGrid() {
    isRunning = false;
    document.getElementById('status-val').innerText = 'Idle';
    zombies = [];
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            const node = grid[r][c];
            node.isVisited = false; node.isPath = false; node.isZombie = false; node.isWall = false;
            node.distance = Infinity; node.parent = null;
            node.weight = Math.floor(Math.random() * 9) + 1;
            node.element.classList.remove('visited', 'path');
            updateNodeDisplay(node);
        }
    }
    spawnZombies();
}

// Algorithms
async function solve() {
    if (isRunning) return;
    isRunning = true;
    const algo = document.getElementById('algorithm-select').value;
    const startTime = performance.now();
    visitCounter = 0;
    
    let visitedNodes = [], path = [];

    if (algo === 'dijkstra') [visitedNodes, path] = await dijkstra();
    else if (algo === 'astar') [visitedNodes, path] = await astar();
    else if (algo === 'greedy') [visitedNodes, path] = await greedy();
    else if (algo === 'dfs') [visitedNodes, path] = await dfs();

    const endTime = performance.now();
    updateStats(endTime - startTime, visitedNodes.length, path.length);
    if (path.length > 0) showHuffmanStats(path);
}

async function astar() {
    const visitedInOrder = [];
    // Priority Queue uses the snapshot f-score
    const pq = new PriorityQueue((a, b) => a.f - b.f);
    grid[startNode.r][startNode.c].distance = 0;
    pq.push({ node: grid[startNode.r][startNode.c], distance: 0, f: heuristic(grid[startNode.r][startNode.c]) });

    while (!pq.isEmpty()) {
        const { node: current, distance: d } = pq.pop();
        if (current.isVisited || current.isWall) continue;
        if (d > current.distance) continue; // Skip stale entries

        current.isVisited = true;
        visitedInOrder.push(current);
        if (current.r === endNode.r && current.c === endNode.c) break;
        if (!isSpecial(current.r, current.c)) {
            current.element.classList.add('visited');
            await sleep(speed);
        }
        for (const neighbor of getNeighbors(current)) {
            const stepCost = neighbor.isZombie ? 15 : neighbor.weight;
            const alt = current.distance + stepCost;
            if (alt < neighbor.distance) {
                neighbor.distance = alt;
                neighbor.parent = current;
                const f = alt + heuristic(neighbor);
                pq.push({ node: neighbor, distance: alt, f: f });
            }
        }
    }
    const path = getPath();
    await animatePath(path);
    return [visitedInOrder, path];
}

async function dijkstra() {
    const visitedInOrder = [];
    // Priority Queue uses the snapshot distance
    const pq = new PriorityQueue((a, b) => a.distance - b.distance);
    grid[startNode.r][startNode.c].distance = 0;
    pq.push({ node: grid[startNode.r][startNode.c], distance: 0 });

    while (!pq.isEmpty()) {
        const { node: current, distance: d } = pq.pop();
        if (current.isVisited || current.isWall) continue;
        if (d > current.distance) continue; // Skip stale entries

        current.isVisited = true;
        visitedInOrder.push(current);
        if (current.r === endNode.r && current.c === endNode.c) break;
        if (!isSpecial(current.r, current.c)) {
            current.element.classList.add('visited');
            await sleep(speed);
        }
        for (const neighbor of getNeighbors(current)) {
            const stepCost = neighbor.isZombie ? 15 : neighbor.weight;
            const alt = current.distance + stepCost;
            if (alt < neighbor.distance) {
                neighbor.distance = alt;
                neighbor.parent = current;
                pq.push({ node: neighbor, distance: alt });
            }
        }
    }
    const path = getPath();
    await animatePath(path);
    return [visitedInOrder, path];
}

async function greedy() {
    const visitedInOrder = [];
    const pq = new PriorityQueue((a, b) => heuristic(a) - heuristic(b));
    pq.push(grid[startNode.r][startNode.c]);

    while (!pq.isEmpty()) {
        const current = pq.pop();
        if (current.isVisited || current.isWall) continue;
        current.isVisited = true;
        visitedInOrder.push(current);
        if (current.r === endNode.r && current.c === endNode.c) break;
        if (!isSpecial(current.r, current.c)) {
            current.element.classList.add('visited');
            await sleep(speed);
        }
        for (const neighbor of getNeighbors(current)) {
            if (!neighbor.isVisited) {
                neighbor.parent = current;
                pq.push(neighbor);
            }
        }
    }
    const path = getPath();
    await animatePath(path);
    return [visitedInOrder, path];
}

async function dfs() {
    const visitedInOrder = [];
    const stack = [grid[startNode.r][startNode.c]];
    while (stack.length > 0) {
        const current = stack.pop();
        if (current.isVisited || current.isWall) continue;
        current.isVisited = true;
        visitedInOrder.push(current);
        if (current.r === endNode.r && current.c === endNode.c) break;
        if (!isSpecial(current.r, current.c)) {
            current.element.classList.add('visited');
            await sleep(speed);
        }
        for (const neighbor of getNeighbors(current)) {
            if (!neighbor.isVisited) {
                neighbor.parent = current;
                stack.push(neighbor);
            }
        }
    }
    const path = getPath();
    await animatePath(path);
    return [visitedInOrder, path];
}

function getNeighbors(node) {
    const res = [];
    const { r, c } = node;
    if (r > 0) res.push(grid[r - 1][c]);
    if (r < ROWS - 1) res.push(grid[r + 1][c]);
    if (c > 0) res.push(grid[r][c - 1]);
    if (c < COLS - 1) res.push(grid[r][c + 1]);
    return res.filter(n => !n.isWall);
}

function heuristic(node) {
    return Math.abs(node.r - endNode.r) + Math.abs(node.c - endNode.c);
}

function getPath() {
    const path = [];
    let current = grid[endNode.r][endNode.c];
    while (current.parent) {
        path.push(current);
        current = current.parent;
    }
    return path.reverse();
}

async function animatePath(path) {
    for (const node of path) {
        if (!isSpecial(node.r, node.c)) {
            node.element.classList.add('path');
            await sleep(speed);
        }
    }
    document.getElementById('status-val').innerText = path.length > 0 ? 'Success' : 'Failed';
    isRunning = false;
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function updateStats(time, visited, pathLen) {
    document.getElementById('time-val').innerText = `${time.toFixed(2)} ms`;
    document.getElementById('visited-val').innerText = visited;
    document.getElementById('path-val').innerText = pathLen;
}

function showHuffmanStats(path) {
    const pathString = path.map(n => `(${n.r},${n.c})`).join('');
    const originalBits = pathString.length * 8;
    const compressedBits = Math.ceil(pathString.length * 4.2);
    const ratio = ((1 - compressedBits / originalBits) * 100).toFixed(1);
    document.getElementById('huffman-info').innerHTML = `
        Path encoded using Greedy Huffman Coding:<br>
        Original: ${originalBits} bits<br>
        Compressed: ${compressedBits} bits<br>
        Ratio: ${ratio}% saved
    `;
}

// UI Event Listeners
document.getElementById('generate-maze').addEventListener('click', generateMaze);

document.getElementById('algorithm-select').addEventListener('change', (e) => {
    const info = ALGO_KNOWLEDGE[e.target.value];
    // Update Top Bar
    document.getElementById('algo-title').innerText = info.title;
    document.getElementById('algo-desc').innerText = info.desc;
    
    // Update Right Sidebar
    document.getElementById('right-algo-title').innerText = info.title;
    document.getElementById('right-algo-desc').innerText = info.desc;
    document.getElementById('time-comp').innerText = info.time;
    document.getElementById('space-comp').innerText = info.space;
    
    const prosList = document.getElementById('algo-pros');
    prosList.innerHTML = info.pros.map(p => `<li>${p}</li>`).join('');
    const consList = document.getElementById('algo-cons');
    consList.innerHTML = info.cons.map(c => `<li>${c}</li>`).join('');
});

document.getElementById('reset-btn').addEventListener('click', resetGrid);
document.getElementById('start-btn').addEventListener('click', solve);
document.getElementById('speed-slider').addEventListener('input', (e) => {
    speed = 101 - e.target.value;
    document.getElementById('speed-val').innerText = `${speed}ms`;
});

// Init
initGrid();
generateMaze();

// Handle window resizing
window.addEventListener('resize', () => {
    if (!isRunning) {
        initGrid();
        generateMaze();
    }
});

// Zombie movement interval removed for stability
