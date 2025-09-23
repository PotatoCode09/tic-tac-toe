// App.tsx
import Game from "./components/Game"; // adjust path if needed
import "./App.css";

function App() {
  return (
    <>
      <h1 className="app-title"> Tic Tac Toe </h1>
      <div className="game-container">
        <Game />
      </div>      
    </>
  );
}

export default App;
