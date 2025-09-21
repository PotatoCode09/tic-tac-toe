import { useState } from "react";
import Board from "./components/Board";
import "./App.css";

function App() {
  const [squares, setSquares] = useState<(string | null)[]>(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  function handlePlay(nextSquares: (string | null)[]) {
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }

  return (
    <>
      {/* New Board test */}
      <Board xIsNext={xIsNext} squares={squares} onPlay={handlePlay} />
    </>
  );
}

export default App;
