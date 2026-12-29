# Terrain Lab

How much of the map does a search algorithm need to explore? Edit a weighted grid and watch A* and Dijkstra take different routes through the same problem.

![The default valley shown with two search frontiers and orange routes](preview.png)

**Try it locally** — Download the ZIP, extract it and open index.html in a modern browser. No build step or external dependencies.

1. Choose **Replay search**. Pause and drag the slider to compare equal numbers of expanded cells.
2. Paint mud across the orange path on either map. The other map updates too. Mud costs five per move. Grass costs one.
3. Draw a continuous wall from top to bottom between S and G. Both searches report that the goal is unreachable. Reopen one cell with grass.
4. Move the endpoints using Start and Goal. Reset valley restores the example.

## A reproducible comparison

| Default 30 × 19 valley | A* | Dijkstra |
| --- | ---: | ---: |
| Final route cost | 74 | 74 |
| Cells explored | 435 | 513 |

These are expansion counts for one layout and tie-breaking rule. Fewer expansions do not guarantee lower elapsed time. The replay advances by expansion index, independent of CPU speed.

## Use the solver

~~~js
const search = require("./search")
const map = [1, 9, 1, 1, 1, 1]
const result = search(map, 3, 0, 2, true)
console.log(result.route) // [0, 3, 4, 5, 2]
console.log(result.cost)  // 4
~~~

Cells are row-major integers. Zero blocks entry. Positive weights up to 999 charge the destination cell on each move. Moving diagonally is disabled. The starting cell is free. An unreachable goal returns Infinity and an empty route.

Both searches use a binary min-heap and skip stale entries. A* adds Manhattan distance to the cost so far. Every legal step costs at least one and can reduce that distance by at most one. This makes the heuristic consistent. Dijkstra sets the estimate to zero. Equal priorities favor greater cost already traveled.

Run **node --test search.test.js** with Node 20 or newer. Tests include a weighted detour, boundary cases and 200 seeded maps checked against an independent repeated-relaxation solver.

Built with OpenAI Codex assistance for implementation, testing and documentation.
