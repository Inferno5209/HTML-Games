import { useState } from 'react';
import Board from './components/Board';

export type Player = 'X' | 'O' | null;

interface Scores {
  X: number;
  O: number;
}

function calculateWinner(squares: Player[]): Player | 'Draw' {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }

  if (!squares.includes(null)) {
    return 'Draw';
  }

  return null;
}

function App() {
  const [board, setBoard] = useState<Player[]>(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState<boolean>(true);
  const [scores, setScores] = useState<Scores>({ X: 0, O: 0 });

  const winner = calculateWinner(board);

  const handleClick = (index: number) => {
    if (board[index] || winner) {
      return;
    }

    const newBoard = [...board];
    newBoard[index] = xIsNext ? 'X' : 'O';
    setBoard(newBoard);

    const newWinner = calculateWinner(newBoard);
    if (newWinner === 'X') {
      setScores({ ...scores, X: scores.X + 1 });
    } else if (newWinner === 'O') {
      setScores({ ...scores, O: scores.O + 1 });
    }

    setXIsNext(!xIsNext);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    // Let winner play first (optional behavior, let's keep it simple and just alternate, or reset to X)
    // Here we'll just keep the current turn order, or you can reset to 'true' to have X always start.
  };

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl font-bold mb-8 text-gray-800">Tic-Tac-Toe</h1>

      <div className="flex gap-8 mb-6">
        <div className="bg-blue-100 p-4 rounded-lg shadow-sm border border-blue-200">
          <p className="text-sm text-blue-800 font-semibold uppercase tracking-wider">Player X</p>
          <p className="text-3xl font-bold text-blue-600 text-center">{scores.X}</p>
        </div>
        <div className="bg-red-100 p-4 rounded-lg shadow-sm border border-red-200">
          <p className="text-sm text-red-800 font-semibold uppercase tracking-wider">Player O</p>
          <p className="text-3xl font-bold text-red-600 text-center">{scores.O}</p>
        </div>
      </div>

      <div className="mb-4 h-8 flex items-center justify-center">
        {winner ? (
          <p className="text-xl font-semibold">
            {winner === 'Draw' ? "It's a Draw!" : `Winner: ${winner}`}
          </p>
        ) : (
          <p className="text-xl">Next player: <span className={`font-bold ${xIsNext ? 'text-blue-600' : 'text-red-600'}`}>{xIsNext ? 'X' : 'O'}</span></p>
        )}
      </div>

      <Board squares={board} onClick={handleClick} />

      <button
        onClick={resetGame}
        className="mt-8 px-6 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
      >
        Play Again
      </button>
    </div>
  );
}

export default App;
