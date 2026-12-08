# matching-card-game-TP

IT'S A MATCH!
Wizard-Cat Memory Matching Game
CC104 – Data Structures and Algorithms
Course and Section: BSIT WMT 2-2

Group 09
Group Members:
Kevin Clyde D. Bibanco
Andrei Deelon M. Josue
Hajie M. Navarrete
Lindsay B. Reyes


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
•	Scoreboard showing the current score, moves, and Total score.
•	Lives display and level progression.
•	Level 5 boss challenge with a countdown timer.
•	Victory and game-over messages.
•	Restart and Next Level buttons.
•	Settings menu with background music and volume controls.
•	Results page and Thank You page.


V. Game Play Instructions
1.	Open the project's index.html file in a web browser.
2.	Click START on the main menu to begin the game.
3.	Select a card to reveal its picture, then select a second card to find its match.
4.	If the two pictures match, the cards remain revealed.
5.	If the pictures do not match, the cards turn face down again after a short delay.
6.	Continue matching the cards and progress through the available levels.
7.	Keep track of your score, accumulated score, moves, and remaining lives.
8.	In Level 5, face the boss challenge and try to defeat it before the timer runs out.
9.	After winning, review the results page and select NEXT to continue to the Thank You page. Use RESTART to replay when available.


VI.	Data Structures and Algorithms
The project applies programming logic commonly used in Data Structures and Algorithms. The JavaScript code manages the card data and game state, processes player selections, compares selected cards, and updates the game display.
Concept	Application in the Game
Arrays / Collections Organize the card information used during gameplay.
Shuffling Randomize the positions of the cards.
Traversal and Loops	Process card elements and update game information.
Searching / Selection	Access the cards selected by the player.
Comparison	Check whether the two selected cards form a matching pair.
Conditional Logic	Choose the appropriate response for matches, mismatches, and game events.


VII. Key Functions
updateCardPicture() – Displays the correct picture on each card.
resetCards() – Resets the selected cards and unlocks the card board.
updateScore(points) – Adds or subtracts points and updates the scoreboard.
updateMovesDisplay() – Updates the number of moves used by the player.
updateLivesDisplay() – Displays the player's remaining lives using fish and fishbone icons.
showBoss() – Displays the Level 5 boss character.
showBossMessage() – Shows the "BOSS INCOMING!!" message before the boss battle.
startBossShuffle() – Randomly changes the positions of unmatched cards during the boss battle.
stopBossShuffle() – Stops the boss card-shuffling effect.
startLevel5Timer() – Starts and updates the Level 5 countdown timer.
showGameResults() – Calculates and displays the final score, remaining time, and total moves. It also saves the highest score using local storage.
updateVolume() – Adjusts the volume of the game's background music.


VIII. Launch Instructions
1. Download or copy the game project folder to your computer.
2. Make sure all project files and folders are included, especially index.html, style.css, script.js, images/, music/, and asset/fonts/.
3. Open index.html using a web browser such as Google Chrome.
4. Click the START button to begin playing.


IX.	Technologies
•	HTML – structures the game screens, cards, buttons, scoreboard, and results page.
•	CSS – controls the layout, colors, pixel-art appearance, backgrounds, and visual effects.
•	JavaScript – handles card matching, score and move updates, lives, level progression, the Level 5 boss timer, and screen interactions.
•	Visual Studio Code – used as the code editor.
•	Web browser – used to run and test the game.
•	GitHub – used for source-code version control and project collaboration.


X. Project Structures
matching-card-game-TP/
├── .vscode/
    └──settings.json
├── asset/fonts
    └──1001fonts-pixel-game-eula.txt
    └──Pixel Game Extrude.otf
    └──pixel game font 1.jpg
    └──pixel game font 2.jpg
    └──pixel game font 3.jpg
    └──pixel game font 4.jpg
    └──pixel game font 5.jpg
    └──pixel game font 6.jpg
    └──pixel game font 7.jpg
    └──pixel game font 8.jpg
    └──pixel game font 9.jpg
    └──pixel game font 10.jpg
    └──Pixel Game.otf
├── images
    └──crystalball-card.png
    └──fish-bone-hp.png
    └──fish-healthbar.png
    └──magicpot-card.png
    └──potion-card.png
    └──spellbook-card.png
    └──staff-card.png
    └──thank-you.png
    └──villain-back.png
    └──wizardcat-card.png
├── music
    └──A Lonely Cherry Tree 🌸.mp3
    └──background-sec-song.mp3
    └──boss-fight-sound.mp3
    └──boss-power.mp3
    └──boss-thunder.mp3
    └──card-appear.mp3
    └──congratulations.mp3
    └──error-card.mp3
    └──evil-laugh.mp3
    └──game-over.mp3
    └──menu-select-fx.mp3
    └──meow-effect (1).mp3
    └──meow-effect (2).mp3
    └──victory-sound.mp3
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
