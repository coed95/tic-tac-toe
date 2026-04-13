# Tic Tac Toe

Part of The Odin Project milestone.
A browser-based Tic Tac Toe game built with HTML, CSS, and JavaScript that focuses on modular JS architecture using factory functions and the module pattern, with minimal global scope and clear separation between game logic and UI logic.

## Technologies Used

- HTML5
- CSS3 (Grid layout)
- JavaScript (ES6)
- Module pattern with IIFE
- Factory functions

## Project Structure

Gameboard  
Stores and manages the board state internally. Provides controlled access through public methods.

GameController  
Handles turn logic, win conditions, tie detection, and game flow.

DisplayController  
Manages DOM updates, rendering, and user interaction events.

Player  
Factory function used to create player objects.

## Learning Goals

This project comes from TOP milestone and was built to practice separating logic from presentation, minimizing global variables, using factory functions, IIFE, DOM and grid layouts with CSS.

## Live Preview

You can run the project locally by opening:

index.html

in your browser.