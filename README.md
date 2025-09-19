# Tic Tac Toe

A lightweight, two‑player browser Tic Tac Toe game built with vanilla HTML, CSS, and JavaScript. Players can enter their names, take turns placing X and O, and the game detects wins or ties. A Restart button instantly starts a fresh round.

## Features
- Player names: Enter custom names for Player 1 (X) and Player 2 (O).
- Turn indicator: Shows whose turn it is and their mark.
- Win/tie detection: Ends the round when someone wins or when all cells are filled.
- Restart: Starts a new game immediately using the current names.
- Move validation: Prevents overwriting a filled cell (shows an alert).
- No build/deps: Pure front‑end; open in a browser.

## Quick Start
You can open the app directly or serve it locally.

Option A — open the file directly:
1. Double‑click `index.html` or open it in your browser.

Option B — serve via a simple local server (recommended):

```bash
cd tic-tac-toe
python3 -m http.server 8000
# Then open http://localhost:8000 in your browser
```

## How to Play
1. Enter names for both players (optional).
2. Click “Start Game”.
3. Click a cell to place your mark. Players alternate turns.
4. When someone wins or the board is full, the round ends and input is disabled.
5. Click “Restart Game” to immediately start a new round with the same names.

Notes:
- You can’t click cells until you press “Start Game”.
- Clicking a filled cell will show an alert and won’t change the board.

## Project Structure
```
.
├── index.html     # UI markup
├── script.js      # Game logic and DOM interactions
├── styles.css     # Styles for layout and board
└── README.md
```

## Tech Stack
- HTML5
- CSS3
- JavaScript (modules via IIFE + factory pattern)

## Implementation Overview
- `Gameboard` module manages the 3×3 board array and resets state.
- `Player(name, mark)` factory creates players (X and O).
- `GameController` handles turns, win/tie checks, and restart logic.
- DOM layer renders the board, listens for clicks, and updates messages.

## Customization
- Default names: Adjust the fallbacks in `startGame()` within `script.js`.
- Messages/alerts: Edit the alert shown for invalid moves.
- Styling: Tweak `styles.css` for sizes, colors, and spacing.

## Troubleshooting
- Styles not loading: Ensure the stylesheet link in `index.html` matches the file name. If your CSS isn’t applied, update the link to:

	```html
	<link rel="stylesheet" href="styles.css">
	```

## Roadmap Ideas
- Highlight the winning line.
- Basic AI opponent (single‑player mode).
- Scoreboard across rounds.
- Subtle animations and mobile enhancements.


