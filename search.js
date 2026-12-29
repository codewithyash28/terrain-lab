function search(grid, width, start, end, astar = true) {
  const n = grid.length;
  if (
    !Number.isInteger(width) ||
    width < 1 ||
    !n ||
    n % width ||
    ![start, end].every((i) => Number.isInteger(i) && i >= 0 && i < n) ||
    grid.some((v) => !Number.isInteger(v) || v < 0 || v > 999)
  )
    throw Error("Invalid terrain");
  const visited = [],
    route = [],
    cost = Array(n).fill(Infinity),
    parent = Array(n),
    heap = [];
  const less = (a, b) => a.f < b.f || (a.f === b.f && a.g > b.g);
  function push(i, g) {
    const h =
      Math.abs((i % width) - (end % width)) +
      Math.abs(Math.floor(i / width) - Math.floor(end / width));
    const item = { i, g, f: g + (astar ? h : 0) };
    let k = heap.length;
    while (k > 0) {
      const p = (k - 1) >> 1;
      if (!less(item, heap[p])) break;
      heap[k] = heap[p];
      k = p;
    }
    heap[k] = item;
  }
  function pop() {
    const first = heap[0],
      last = heap.pop();
    if (heap.length) {
      let k = 0;
      while (2 * k + 1 < heap.length) {
        let j = 2 * k + 1;
        if (heap[j + 1] && less(heap[j + 1], heap[j])) j++;
        if (!less(heap[j], last)) break;
        heap[k] = heap[j];
        k = j;
      }
      heap[k] = last;
    }
    return first;
  }
  if (grid[start] && grid[end]) {
    push(start, 0);
    cost[start] = 0;
  }
  while (heap.length) {
    const { i, g } = pop();
    if (g !== cost[i]) continue;
    visited.push(i);
    if (i === end) {
      for (let j = i; j !== undefined; j = parent[j]) route.push(j);
      break;
    }
    for (const j of [
      i - width,
      i + width,
      i % width ? i - 1 : -1,
      (i + 1) % width ? i + 1 : -1,
    ]) {
      if (!grid[j] || cost[j] <= g + grid[j]) continue;
      cost[j] = g + grid[j];
      parent[j] = i;
      push(j, cost[j]);
    }
  }
  return { cost: cost[end], visited, route: route.reverse() };
}
if (typeof module !== "undefined") module.exports = search;
