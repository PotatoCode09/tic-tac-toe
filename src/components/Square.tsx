import "./styles/Square.css";

interface Props {
  value: string | null;
  onSquareClick: () => void;
}

function Square({ value, onSquareClick }: Props) {
  return (
    <button className="square" onClick={onSquareClick}>
      {value}
    </button>
  );
}

export default Square;
