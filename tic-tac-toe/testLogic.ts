import { Player } from './src/App';
import * as assert from 'assert';

// Extract the calculateWinner logic for testing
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

console.log('Testing Game Logic...');

// Test 1: Empty board
let board: Player[] = Array(9).fill(null);
assert.strictEqual(calculateWinner(board), null, 'Empty board should have no winner');

// Test 2: X wins horizontally
board = ['X', 'X', 'X', null, null, null, null, null, null];
assert.strictEqual(calculateWinner(board), 'X', 'X should win horizontally on the top row');

// Test 3: O wins vertically
board = ['O', null, null, 'O', null, null, 'O', null, null];
assert.strictEqual(calculateWinner(board), 'O', 'O should win vertically on the first column');

// Test 4: X wins diagonally
board = ['X', null, null, null, 'X', null, null, null, 'X'];
assert.strictEqual(calculateWinner(board), 'X', 'X should win diagonally from top-left to bottom-right');

// Test 5: Draw
board = ['X', 'O', 'X', 'X', 'O', 'O', 'O', 'X', 'X'];
assert.strictEqual(calculateWinner(board), 'Draw', 'Board full with no lines should be a Draw');

console.log('All tests passed successfully!');
