import { useState } from 'react';
import Board from './components/Board';

// Constants
const BOARD_SIZE = 9;
const WINNING_COMBINATIONS = [
  [0, 1, 2], // Top row
  [3, 4, 5], // Middle row
  [6, 7, 8], // Bottom row
  [0, 3, 6], // Left column
  [1, 4, 7], // Middle column
  [2, 5, 8], // Right column
  [0, 4, 8], // Diagonal top-left to bottom-right
  [2, 4, 6], // Diagonal top-right to bottom-left
];

function App() {
  // Game state: array of 9 squares (null, 'X', or 'O')
  const [board, setBoard] = useState(Array(BOARD_SIZE).fill(null));
  const [isXNext, setIsXNext] = useState(true);

  // Calculate winner based on current board state
  const calculateWinner = (squares) => {
    for (let combination of WINNING_COMBINATIONS) {
      const [a, b, c] = combination;
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  const winner = calculateWinner(board);
  const isDraw = !winner && board.every(square => square !== null);

  // Handle square click
  const handleSquareClick = (index) => {
    // Prevent clicking if game is over or square is occupied
    if (winner || isDraw || board[index]) {
      return;
    }

    // Create new board with the clicked square updated
    const newBoard = [...board];
    newBoard[index] = isXNext ? 'X' : 'O';
    
    setBoard(newBoard);
    setIsXNext(!isXNext);
  };

  // Reset game to initial state
  const handleReset = () => {
    setBoard(Array(BOARD_SIZE).fill(null));
    setIsXNext(true);
  };

  // Determine game status message
  const getStatus = () => {
    if (winner) {
      return `Winner: ${winner}`;
    }
    if (isDraw) {
      return 'Draw';
    }
    return `Next player: ${isXNext ? 'X' : 'O'}`;
  };

  return (
    <div className="game">
      <h1>Tic Tac Toe</h1>
      <div className="status">{getStatus()}</div>
      <Board board={board} onSquareClick={handleSquareClick} />
      <button className="reset-button" onClick={handleReset}>
        Reset Game
      </button>
    </div>
  );
}

export default App;
