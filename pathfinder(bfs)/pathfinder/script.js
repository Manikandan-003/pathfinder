const rows = 20, cols = 20;
let grid = [];
let start = null, end = null;

const gridDiv = document.getElementById("grid");

function createGrid() {
  for (let r = 0; r < rows; r++) {
    let row = [];
    for (let c = 0; c < cols; c++) {
      let cell = document.createElement("div");
      cell.classList.add("cell");
      cell.dataset.row = r;
      cell.dataset.col = c;
      cell.onclick = () => handleClick(cell, r, c);
      gridDiv.appendChild(cell);
      row.push(cell);
    }
    grid.push(row);
  }
}

function handleClick(cell, r, c) {
  if (!start) {
    start = { r, c };
    cell.classList.add("start");
  } else if (!end) {
    end = { r, c };
    cell.classList.add("end");
  } else {
    cell.classList.toggle("wall");
  }
}

function getNeighbors(r, c) {
  let dirs = [[1,0],[-1,0],[0,1],[0,-1]];
  return dirs
    .map(([dr,dc]) => [r+dr, c+dc])
    .filter(([nr,nc]) => nr>=0 && nc>=0 && nr<rows && nc<cols);
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function startBFS() {
  if (!start || !end) return alert("Select start and end!");

  let queue = [[start.r, start.c]];
  let visited = Array.from({length: rows}, () => Array(cols).fill(false));
  let parent = {};
  visited[start.r][start.c] = true;

  while (queue.length) {
    let [r,c] = queue.shift();

    if (r === end.r && c === end.c) break;

    for (let [nr,nc] of getNeighbors(r,c)) {
      if (!visited[nr][nc] && !grid[nr][nc].classList.contains("wall")) {
        visited[nr][nc] = true;
        parent[`${nr},${nc}`] = [r,c];
        queue.push([nr,nc]);
        grid[nr][nc].classList.add("visited");
        await sleep(20);
      }
    }
  }

  let cur = `${end.r},${end.c}`;
  while (parent[cur]) {
    let [r,c] = parent[cur];
    grid[r][c].classList.add("path");
    cur = `${r},${c}`;
    await sleep(30);
  }
}

function clearGrid() {
  location.reload();
}

createGrid();
