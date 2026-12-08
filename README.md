# matching-card-game-TP

IT'S A MATCH!
Wizard-Cat Memory Matching Game
Course: CC104 – Data Structures and Algorithms
Section: BSIT WMT 2-2

Group Group 9 Members
Josue, Deelon Andrei M.
Navarrete, Hajie M.
Reyes, Lindsay B.
Bibanco, Kevin Clyde D.

Submitted to: Mr. Jackson Soriano
Date of Submission: 

I.	Introduction 
IT'S A MATCH! is a browser-based memory matching game with a wizard-cat and pixel-art theme. Players flip two cards at a time and try to find matching pictures. The game challenges players to remember the cards they have already seen while progressing through different levels.

The project applies programming concepts related to Data Structures and Algorithms to an interactive game. JavaScript manages the cards, checks selected pairs, updates the score and moves, and controls the game's progress. The interface is built with HTML and styled with CSS.

II.	Objectives
1.	Find matching picture pairs by selecting two cards at a time.
2.	Improve memory, concentration, and visual recognition.
3.	Progress through the game's levels while managing moves and remaining lives.
4.	Demonstrate how programming logic and data handling can be used in an interactive browser game.

III. Game Description 
IT'S A MATCH! is an interactive memory matching game where players reveal two cards at a time to find pictures that belong together. Players must remember the position and appearance of each revealed card. When two cards match, they stay revealed; when they do not match, they turn face down again after a short delay.
The game features a wizard-cat theme with pixel-art visuals, a main menu, a How to Play screen, and a 12-card game board. Players can track their current score, accumulated score, moves, and remaining lives as they progress through levels. Level 5 includes a boss challenge with a countdown timer. The game also provides restart and next-level controls, sound settings with background music and volume adjustment, a results page after the boss is defeated, and a Thank You page.

IV.	Game Features
•	12 card spaces arranged in a 4 × 3 grid.
•	Memory-based matching of picture pairs.
•	Interactive cards that reveal their pictures when selected.
•	Automatic checking of the two selected cards.
•	Matched cards remain revealed.
•	Unmatched cards turn face down again after a short delay.
•	Scoreboard showing the current score, moves, and accumulated score.
•	Lives display and level progression.
•	Level 5 boss challenge with a countdown timer.
•	Victory and game-over messages.
•	Restart and Next Level buttons.
•	Settings menu with background music and volume controls.
•	Results page and Thank You page.

V.	Data Structures and Algorithms
The project applies programming logic commonly used in Data Structures and Algorithms. The JavaScript code manages the card data and game state, processes player selections, compares selected cards, and updates the game display.
Concept	Application in the Game
Arrays / Collections	Organize the card information used during gameplay.
Shuffling	Randomize the positions of the cards.
Traversal and Loops	Process card elements and update game information.
Searching / Selection	Access the cards selected by the player.
Comparison	Check whether the two selected cards form a matching pair.
Conditional Logic	Choose the appropriate response for matches, mismatches, and game events.

VI.	Technologies
•	HTML – structures the game screens, cards, buttons, scoreboard, and results page.
•	CSS – controls the layout, colors, pixel-art appearance, backgrounds, and visual effects.
•	JavaScript – handles card matching, score and move updates, lives, level progression, the Level 5 boss timer, and screen interactions.
•	Visual Studio Code – used as the code editor.
•	Web browser – used to run and test the game.
•	GitHub – used for source-code version control and project collaboration.

VII. Project Structures
matching-card-game-TP/
├── .vscode/
├── asset/
│   └── fonts/
├── images/
├── music/
├── health-bar.png
├── how-to-play-bg.png
├── index.html
├── mystic-cat-card-back.png
├── README.md
├── scoreboard-design.png
├── script.js
├── style.css
├── wizard-cat-bg.png
└── wooden-game-table.png

VIII. Game Play Instructions
1.	Open the project's index.html file in a web browser.
2.	Click START on the main menu to begin the game.
3.	Select a card to reveal its picture, then select a second card to find its match.
4.	If the two pictures match, the cards remain revealed.
5.	If the pictures do not match, the cards turn face down again after a short delay.
6.	Continue matching the cards and progress through the available levels.
7.	Keep track of your score, accumulated score, moves, and remaining lives.
8.	In Level 5, face the boss challenge and try to defeat it before the timer runs out.
9.	After winning, review the results page and select NEXT to continue to the Thank You page. Use RESTART to replay when available.