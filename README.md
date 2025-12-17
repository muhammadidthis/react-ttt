# Tic Tac Toe

A clean, minimal Tic Tac Toe game built with React + JavaScript.

## Features

- 3x3 board
- Two players: X and O
- Automatic win detection
- Draw detection
- Reset game functionality

## Setup

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Open your browser to the URL shown (typically http://localhost:5173)

## Component Structure

- **App.jsx** → Owns game state (board, current player), handles game logic
- **Board.jsx** → Renders the 3x3 grid, passes callbacks to squares
- **Square.jsx** → Single square button (fully controlled via props)

## How to Play

1. Click any empty square to place your mark (X or O)
2. Players alternate turns automatically
3. Game detects winner or draw
4. Click "Reset Game" to start over
