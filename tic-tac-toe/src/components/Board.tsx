import Square from './Square';
import type { Player } from '../App';

interface BoardProps {
  squares: Player[];
  onClick: (index: number) => void;
}

function Board({ squares, onClick }: BoardProps) {
  return (
    <div className="grid grid-cols-3 gap-2 bg-gray-300 p-2 rounded-lg">
      {squares.map((square, index) => (
        <Square
          key={index}
          value={square}
          onClick={() => onClick(index)}
        />
      ))}
    </div>
  );
}

export default Board;
