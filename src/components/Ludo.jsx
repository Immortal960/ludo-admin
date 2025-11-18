import React, { useState, useEffect } from "react";


const ROWS = 8;
const COLS = 4;
const MINES = 1;

function App() {
  const [grid, setGrid] = useState([]);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    initGrid();
  }, []);

  const initGrid = () => {
    let newGrid = Array(ROWS)
      .fill(null)
      .map(() =>
        Array(COLS).fill({ value: 0, revealed: false, flagged: false })
      );

    // Place mines
    let minesPlaced = 0;
    while (minesPlaced < MINES) {
      let r = Math.floor(Math.random() * ROWS);
      let c = Math.floor(Math.random() * COLS);
      if (newGrid[r][c].value === 0) {
        newGrid[r][c] = { ...newGrid[r][c], value: "💣" };
        minesPlaced++;
      }
    }

    // Calculate numbers
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (newGrid[r][c].value !== "💣") {
          let mines = 0;
          for (let i = -1; i <= 1; i++) {
            for (let j = -1; j <= 1; j++) {
              if (
                r + i >= 0 &&
                r + i < ROWS &&
                c + j >= 0 &&
                c + j < COLS &&
                newGrid[r + i][c + j].value === "💣"
              ) {
                mines++;
              }
            }
          }
          newGrid[r][c] = { ...newGrid[r][c], value: mines };
        }
      }
    }

    setGrid(newGrid);
    setGameOver(false);
  };

  const revealCell = (r, c) => {
    if (gameOver || grid[r][c].revealed || grid[r][c].flagged) return;

    let newGrid = [...grid];
    newGrid[r][c].revealed = true;

    if (newGrid[r][c].value === "💣") {
      setGameOver(true);
      alert("Game Over!");
      return;
    }

    if (newGrid[r][c].value === 0) {
      for (let i = -1; i <= 1; i++) {
        for (let j = -1; j <= 1; j++) {
          if (
            r + i >= 0 &&
            r + i < ROWS &&
            c + j >= 0 &&
            c + j < COLS &&
            !newGrid[r + i][c + j].revealed
          ) {
            revealCell(r + i, c + j);
          }
        }
      }
    }

    setGrid([...newGrid]);
  };

  const toggleFlag = (e, r, c) => {
    e.preventDefault();
    if (gameOver || grid[r][c].revealed) return;

    let newGrid = [...grid];
    newGrid[r][c].flagged = !newGrid[r][c].flagged;
    setGrid(newGrid);
  };

  return (
    <div className="app">
      <h1>Minesweeper</h1>
      <button onClick={initGrid}>Restart</button>
      <div className="grid">
        {grid.map((row, r) =>
          row.map((cell, c) => (
            <div
              key={`${r}-${c}`}
              className={`cell ${cell.revealed ? "revealed" : ""}`}
              onClick={() => revealCell(r, c)}
              onContextMenu={(e) => toggleFlag(e, r, c)}
            >
              {cell.revealed
                ? cell.value !== 0
                  ? cell.value
                  : ""
                : cell.flagged
                ? "🚩"
                : ""}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
