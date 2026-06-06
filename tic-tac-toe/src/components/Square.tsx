import type { Player } from '../App';

interface SquareProps {
  value: Player;
  onClick: () => void;
}

function Square({ value, onClick }: SquareProps) {
  const getTextColor = (val: Player) => {
    if (val === 'X') return 'text-blue-600';
    if (val === 'O') return 'text-red-600';
    return '';
  };

  return (
    <button
      className={`w-24 h-24 bg-white text-5xl font-bold flex items-center justify-center rounded-md transition-colors
        ${!value ? 'hover:bg-gray-100 cursor-pointer' : 'cursor-default'}
        ${getTextColor(value)}
      `}
      onClick={onClick}
      disabled={value !== null}
    >
      {value}
    </button>
  );
}

export default Square;
