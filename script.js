// Background Music
const backgroundMusic = document.getElementById("backgroundMusic");

const clickSound = new Audio("music/menu-select-fx.mp3");
clickSound.volume = 0.5;

// Card appearance sound
const cardAppearSound = new Audio("music/card-appear.mp3");
cardAppearSound.volume = 1;

// Play card appearance sound
function playCardAppearSound() {

    const sound = cardAppearSound.cloneNode();

    sound.volume = 0.35;
    sound.play();

}

// Victory Sound
const victorySound = new Audio("music/victory-sound.mp3");
victorySound.volume = 0.5;

function playVictorySound() {
    victorySound.currentTime = 0;

    victorySound.play().catch(error => {
        console.log("Victory sound error:", error);
    });
}

// Game Over Sound
const gameOverSound = new Audio("music/game-over.mp3");
gameOverSound.volume = 0.5;

// Second Background Music (Gameplay)
const gameMusic = new Audio("music/background-sec-song.mp3");
gameMusic.loop = true;
gameMusic.volume = 0.2;

// Level 5 Boss Battle Music
const bossMusic = new Audio("music/boss-fight-sound.mp3");
bossMusic.loop = true;
bossMusic.volume = 0.2;

function playClickSound() {

    clickSound.pause();
    clickSound.currentTime = 0;

    clickSound.play().catch(error => {
        console.log("Click sound error:", error);
    });

}

// Shuffle Sound Effects
const laughSound = new Audio("music/evil-laugh.mp3");
laughSound.volume = 0.8;

const shuffleSound = new Audio("music/boss-power.mp3");
shuffleSound.volume = 0.7;

const secshuffSound = new Audio("music/boss-thunder.mp3");
secshuffSound.volume = 0.7;

// Master Volume
let masterVolume = 0.5;

// Apply volume to both songs
backgroundMusic.volume = masterVolume;
gameMusic.volume = masterVolume;
bossMusic.volume = masterVolume;

// Error Sound
const errorSound = new Audio("music/error-card.mp3");
errorSound.volume = 0.3;

// Meow Sounds
const meowSounds = [
    new Audio("music/meow-effect (1).mp3"),
    new Audio("music/meow-effect (2).mp3")
];

// Meow volume
meowSounds.forEach(sound => {
    sound.volume = 0.5;
});

// Start button
const startButton = document.querySelector(".start-button");

// Restart and Next Level Buttons
const restartButton = document.getElementById("restartButton");
const nextLevelButton = document.getElementById("nextLevelButton");
const victoryMessage = document.getElementById("victoryMessage");
const gameOverMessage = document.getElementById("gameOverMessage");
const bossMessage = document.getElementById("bossMessage");
const bossContainer = document.getElementById("bossContainer");
const thankYouPage = document.getElementById("thankYouPage");

// Congratulations Message
const winMessage = document.getElementById("winMessage");

// Game Results Page
const resultsPage = document.getElementById("resultsPage");
const resultsNextButton = document.getElementById("resultsNextButton");

// Game Results Sound
const gameResultsSound = new Audio("music/game-result.mp3");
gameResultsSound.volume = 0.8;

// Results Score Display
const resultScoreDisplay = document.getElementById("resultScore");
const resultTimeDisplay = document.getElementById("resultTime");
const resultMovesDisplay = document.getElementById("resultMoves");

const highestScoreResult = document.getElementById("highestScoreResult");
const finalScoreResult = document.getElementById("finalScoreResult");
const timeRemainingResult = document.getElementById("timeRemainingResult");
const totalMovesResult = document.getElementById("totalMovesResult");

// Thank You Page Music
const thankYouMusic = new Audio("music/congratulations.mp3");
thankYouMusic.loop = true;
thankYouMusic.volume = 0.8;

// Restart Button
restartButton.addEventListener("click", () => {

    playClickSound();
    victoryMessage.style.display = "none";
    gameOverMessage.style.display = "none";
    winMessage.style.display = "none";
    bossMessage.style.display = "none";

    // Reset level completion status
    levelCompleted = false;
    nextLevelButton.disabled = true;
    nextLevelButton.textContent = "NEXT LEVEL";

    // Reset selected cards
    firstCard = null;
    secondCard = null;
    lockBoard = false;

    // Reset score and moves
    score = 0;
    totalAccumulatedScore = 0;
    totalMoves = 0;
    moves = 0;
    matchedPairs = 0;

    scoreDisplay.textContent = 0;
    totalScoreDisplay.textContent = 0;
    updateMovesDisplay();

    // Reset lives
    lives = 9;
    updateLivesDisplay();

    // Flip all cards down first
    cards.forEach(card => {
    card.classList.remove("matched");
    card.classList.add("flipped");
    });

    // Wait for the flip animation
    setTimeout(() => {

    // Shuffle cards
    cardValues.sort(() => Math.random() - 0.5);

    // Update card values
    cards.forEach((card, index) => {

        updateCardPicture(card, cardValues[index]);

        card.classList.remove("flipped");

    });

    resetCards();
   if (currentLevel === 5) {
    startBossShuffle();
    startLevel5Timer();

    bossMusic.currentTime = 0;
    bossMusic.play();
}

    }, 600);

    // Show cards again
    gameContainer.classList.add("show-cards");

});

// Next Level Button Sound
nextLevelButton.addEventListener("click", () => {

    // Hide messages from the previous level
    victoryMessage.style.display = "none";
    winMessage.style.display = "none";
    bossMessage.style.display = "none";
    gameOverMessage.style.display = "none";

    playClickSound();

    if (!levelCompleted) return;

    if (currentLevel === maxLevel) {
        alert("CONGRATULATIONS! YOU COMPLETED ALL 5 LEVELS!");
        nextLevelButton.disabled = true;
        nextLevelButton.textContent = "COMPLETED";
        return;
    }

    
    // Move to the next level
    currentLevel++;
    levelDisplay.textContent = "LEVEL " + currentLevel;

    // Change music when entering Level 5
    if (currentLevel === 5) {
    
    // Show BOSS INCOMING message
    showBossMessage();

    // Stop normal gameplay music
    gameMusic.pause();
    gameMusic.currentTime = 0;

    // Play final boss music
    bossMusic.pause();
    bossMusic.currentTime = 0;

    bossMusic.play().catch(error => {
        console.log("Boss music error:", error);
    });

    // Show final boss
    showBoss();

    } else {
    // Play normal gameplay music for other levels
    bossMusic.pause();
    bossMusic.currentTime = 0;

    gameMusic.play().catch(error => {
        console.log("Game music error:", error);
    }); 

}

    // Reset level status
    levelCompleted = false;
    nextLevelButton.disabled = true;

    // Reset score, moves, and lives
    score = 0;
    scoreDisplay.textContent = 0;
   

    moves = 0;
    updateMovesDisplay();

    matchedPairs = 0;
    lives = 9;
    updateLivesDisplay();

    // Shuffle cards
    cardValues.sort(() => Math.random() - 0.5);

    // Reset every card
    cards.forEach((card, index) => {
        card.classList.remove("flipped", "matched");

        updateCardPicture(card, cardValues[index]);
    });

    resetCards();

    if (currentLevel === 5) {

    startBossShuffle();
    startLevel5Timer();
    
    } else {

    stopBossShuffle();
    clearInterval(level5TimerInterval);
    level5TimerDisplay.style.display = "none";
}

});

// Screen transition
const screenTransition = document.getElementById("screenTransition");

// Game container
const gameContainer = document.querySelector(".game-container");

// Start the game
startButton.addEventListener("click", () => {

    playClickSound();

    startButton.disabled = true;

    // Automatically reset Boss Level when returning from Results
    if (currentLevel === 5) {

        levelCompleted = false;
        matchedPairs = 0;

        // Reset scores and moves
        score = 0;
        totalAccumulatedScore = 0;
        totalMoves = 0;
        moves = 0;

        scoreDisplay.textContent = 0;
        totalScoreDisplay.textContent = 0;
        updateMovesDisplay();

        // Reset lives
        lives = 9;
        updateLivesDisplay();

        // Reset game messages
        victoryMessage.style.display = "none";
        gameOverMessage.style.display = "none";
        winMessage.style.display = "none";
        showBossMessage();
        
        // Reset cards and shuffle
        cardValues.sort(() => Math.random() - 0.5);

        cards.forEach((card, index) => {
            card.classList.remove("flipped", "matched");
            updateCardPicture(card, cardValues[index]);
        });

        resetCards();

        // Restart Boss Battle timer and shuffle
        startBossShuffle();
        startLevel5Timer();

    }

     // Stop menu music
    backgroundMusic.pause();
    backgroundMusic.currentTime = 0;

    // Play the correct music depending on the level
    if (currentLevel === 5) {
        bossMusic.currentTime = 0;
        bossMusic.play();
    } else {
        gameMusic.currentTime = 0;
        gameMusic.play();
    }

    // Fade the entire screen to black
    screenTransition.classList.add("active");

    // Wait until the black screen transition finishes
    screenTransition.addEventListener("transitionend", function fadeFinished(event) {

        if (event.propertyName !== "opacity") return;

        screenTransition.removeEventListener("transitionend", fadeFinished);

        // Switch to the game screen
        document.body.classList.add("game-started");

        // Fade away the black screen
        screenTransition.classList.remove("active");

        // Wait until the screen is completely visible
        screenTransition.addEventListener("transitionend", function screenVisible(event) {

            if (event.propertyName !== "opacity") return;

            screenTransition.removeEventListener("transitionend", screenVisible);

            // Wait another 2 seconds before showing the cards
            setTimeout(() => {

                gameContainer.classList.add("show-cards");

                // Match sound timing with CSS animation delays
                const cardSoundDelays = [
                    0.00,
                    0.18,
                    0.06,
                    0.24,
                    0.12,
                    0.30,
                    0.03,
                    0.21,
                    0.09,
                    0.05,
                    0.27,
                    0.09
            ];

            // Play sound when each card appears
                cardSoundDelays.forEach((delay) => {

                    setTimeout(() => {
                    playCardAppearSound();
            }, delay * 1000);

});

            }, 250);

        });

    });

});

// Play music when the page opens
backgroundMusic.play().catch(() => {
    // Browser may require the player to interact first
    document.addEventListener("click", function startMusic() {
        backgroundMusic.play();
    }, { once: true });
});

// Settings elements
const settingsToggle = document.getElementById("settingsToggle");
const settingsMenu = document.getElementById("settingsMenu");
const settingsClose = document.getElementById("settingsClose");

const volumeSlider = document.querySelector(".volume-slider");
const volumeValue = document.querySelector(".volume-value");

const volumeMinus = document.querySelector(".volume-minus");
const volumePlus = document.querySelector(".volume-plus");

// Open settings
settingsToggle.addEventListener("click", () => {
    playClickSound();
    settingsMenu.classList.toggle("active");
});

// Close settings
settingsClose.addEventListener("click", () => {
    playClickSound();
    settingsMenu.classList.remove("active");
});

// Update Volume
function updateVolume() {

    // Get the slider value
    masterVolume = volumeSlider.value / 100;

    // Apply volume to all music
    backgroundMusic.volume = masterVolume;
    gameMusic.volume = masterVolume;
    bossMusic.volume = masterVolume;
    gameResultsSound.volume = masterVolume;
    thankYouMusic.volume = masterVolume;

    // Update percentage text
    volumeValue.textContent = volumeSlider.value + "%";

}

// Update volume while sliding
volumeSlider.addEventListener("input", updateVolume);

// Decrease volume
volumeMinus.addEventListener("click", () => {
    playClickSound();
    volumeSlider.value = Math.max(0, Number(volumeSlider.value) - 10);
    updateVolume();
});

// Increase volume
volumePlus.addEventListener("click", () => {
    playClickSound();
    volumeSlider.value = Math.min(100, Number(volumeSlider.value) + 10);
    updateVolume();
});

// Click particle effects
document.addEventListener("click", function (event) {

    const colors = [
        "#f9c462",
        "#ff8fab",
        "#cc94ed",
        "#609dff",
        "#6af879"
    ];

    for (let i = 0; i < 24; i++) {

        const particle = document.createElement("span");
        particle.classList.add("click-particle");

        particle.style.left = event.clientX + "px";
        particle.style.top = event.clientY + "px";

        particle.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        const angle = (Math.PI * 2 * i) / 12;
        const distance = 60;

        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        particle.style.setProperty("--x", x + "px");
        particle.style.setProperty("--y", y + "px");

        document.body.appendChild(particle);

        setTimeout(function () {
            particle.remove();
        }, 600);
    }

});

// How to Play Screen
const howToPlayButton = document.getElementById("howToPlayButton");
const howToPlayScreen = document.getElementById("howToPlayScreen");
const backButton = document.getElementById("backButton");

// Open How to Play
howToPlayButton.addEventListener("click", function() {
    playClickSound();

    document.body.classList.add("how-to-play-open");

    howToPlayScreen.classList.add("active");

});

// Back to Main Menu
backButton.addEventListener("click", function() {
    playClickSound();

    document.body.classList.remove("how-to-play-open");

    howToPlayScreen.classList.remove("active");

});


// Game Back Button
const gameBackButton = document.getElementById("gameBackButton");

gameBackButton.addEventListener("click", function() {

    playClickSound();
    stopBossShuffle();

    // Fade the screen to black
    screenTransition.classList.add("active");

    screenTransition.addEventListener("transitionend", function backFinished(event) {

        if (event.propertyName !== "opacity") return;

        screenTransition.removeEventListener("transitionend", backFinished);

        // Return to the main menu
        document.body.classList.remove("game-started");

        // Hide the game cards
        gameContainer.classList.remove("show-cards");

        // Reset the START button
        startButton.disabled = false;

        // Stop all gameplay music
        gameMusic.pause();
        gameMusic.currentTime = 0;

        bossMusic.pause();
        bossMusic.currentTime = 0;

        // Play main menu music
        backgroundMusic.currentTime = 0;
        backgroundMusic.play().catch(error => {
            console.log("Menu music error:", error);
        });

        // Fade away the black screen
        screenTransition.classList.remove("active");

    });

});


// CARD FLIP FUNCTIONALITY
const cards = document.querySelectorAll(".card");

// CARD PICTURES
const cardImages = {
    cat1: "images/crystalball-card.png",
    cat2: "images/magicpot-card.png",
    cat3: "images/potion-card.png",
    cat4: "images/spellbook-card.png",
    cat5: "images/staff-card.png",
    cat6: "images/wizardcat-card.png"
};

// Duplicate each picture to create matching pairs
const symbols = Object.keys(cardImages);
let cardValues = [...symbols, ...symbols];

// Shuffle cards
cardValues.sort(() => Math.random() - 0.5);

// Display the card picture
function updateCardPicture(card, value) {
    card.dataset.value = value;

    const front = card.querySelector(".card-front");

    front.innerHTML = `
        <img src="${cardImages[value]}" alt="${value}">
    `;

    const image = front.querySelector("img");

    // Default image size
    image.style.width = "100%";
    image.style.height = "100%";
    image.style.objectFit = "contain";

    // Individual card picture sizes
    if (value === "crystalball") {
        image.style.width = "80%";
        image.style.height = "80%";
    }

    else if (value === "magicpot") {
        image.style.width = "10%";
        image.style.height = "10%";
    }

    else if (value === "potion") {
        image.style.width = "95%";
        image.style.height = "95%";
    }

}

let currentLevel = 1;
let level5Time = 300;
let level5TimerInterval = null;
const level5TimerDisplay = document.getElementById("level5Timer");
level5TimerDisplay.style.display = "none";
const maxLevel = 5;

const levelDisplay = document.getElementById("levelDisplay");
levelDisplay.textContent = "LEVEL " + currentLevel;

let levelCompleted = false;

// Shuffle cards
cardValues.sort(() => Math.random() - 0.5);

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let matchedPairs = 0;
let lives = 9;

// PIXEL FISH LIVES
const livesDisplay = document.getElementById("livesDisplay");

const fishContainer = document.createElement("div");
fishContainer.classList.add("fish-container");

livesDisplay.appendChild(fishContainer);

// Display remaining fish lives
function updateLivesDisplay() {
    fishContainer.innerHTML = "";

    for (let i = 0; i < 9; i++) {
        const fish = document.createElement("img");

        fish.classList.add("pixel-heart");

        if (i >= lives) {
            fish.src = "images/fish-bone-hp.png";
        } else {
            fish.src = "images/fish-healthbar.png";
        }

        fish.alt = i >= lives ? "Lost life" : "Remaining life";

        fishContainer.appendChild(fish);
    }
}

updateLivesDisplay();

// SCOREBOARD
let score = 0;
let totalAccumulatedScore = 0;
const scoreDisplay = document.getElementById("score");
const totalScoreDisplay = document.getElementById("totalScore");

let moves = 0;
let totalMoves = 0;
const movesDisplay = document.getElementById("moves");

const maxMoves = 15;

function updateMovesDisplay() {
    movesDisplay.textContent = `${moves}/${maxMoves}`;
}

function updateScore(points) {
    score += points;
    scoreDisplay.textContent = score;
}


// Prepare cards
cards.forEach((card, index) => {

    card.innerHTML = `
        <div class="card-inner">
            <div class="card-front"></div>
            <div class="card-back"></div>
        </div>
    `;

    updateCardPicture(card, cardValues[index]);

    card.addEventListener("click", () => {

        // Prevent invalid clicks
        if (
            lockBoard ||
            card.classList.contains("matched")
        ) {
            return;
        }

        playClickSound();

        // Click the same card again to flip it down
        if (card === firstCard) {

            card.classList.remove("flipped");

            moves++;
            updateMovesDisplay();

            firstCard = null;

            return;
        }

        // Flip card face-up
        card.classList.add("flipped");

        // Select first card
        if (!firstCard) {

            firstCard = card;
            return;

        }

        // Select second card
        secondCard = card;

        lockBoard = true;

        // Check if cards match
        if (firstCard.dataset.value === secondCard.dataset.value) {

            // Play a random meow sound
            const randomMeow = meowSounds[
                Math.floor(Math.random() * meowSounds.length)
            ];

            randomMeow.currentTime = 0;
            randomMeow.play().catch(error => {
                console.log("Meow sound error:", error);
            });

            firstCard.classList.add("matched");
            secondCard.classList.add("matched");

            matchedPairs++;

            updateScore(10);

            // Reset selected cards
            resetCards();

    
if (matchedPairs === 6) {

    lockBoard = true;

    setTimeout(() => {

        if (moves <= 15) {
            updateScore(10);
        } else {
            updateScore(-10);
        }

        totalAccumulatedScore += score;
        totalMoves += moves;
        totalScoreDisplay.textContent = totalAccumulatedScore;

        // Play victory sound only once
        playVictorySound();

        // Mark the level as completed
        levelCompleted = true;
        clearInterval(level5TimerInterval);

        stopBossShuffle();
        // Stop Boss Fight Music after winning
        if (currentLevel === 5) {
        bossMusic.pause();
        bossMusic.currentTime = 0;
        }

        // Show LEVEL CLEARED
        victoryMessage.style.display = "block";

        // Show CONGRATULATIONS only after Level 5
        if (currentLevel === 5) {
            winMessage.style.display = "block";
        }

        // Disable Next Level temporarily
        nextLevelButton.disabled = true;

        setTimeout(() => {
            nextLevelButton.disabled = false;
        }, 4000);

    }, 500);
}


        } else {

        moves++;
        updateMovesDisplay();

        // Wrong pair: lose 1 life
        lives--;
        updateLivesDisplay();

        updateScore(-2);

    if (lives <= 0) {

        // Show GAME OVER
        gameOverMessage.style.display = "block";
        clearInterval(level5TimerInterval);
        stopBossShuffle();

        // Play Game Over Sound
        gameOverSound.currentTime = 0;
        gameOverSound.play();

        // Stop the game
        lockBoard = true;

        // Stop gameplay music
        gameMusic.pause();
        bossMusic.pause();

        return;
    }

            // Play error sound
            errorSound.currentTime = 0;
            errorSound.play().catch(error => {
                console.log("Error sound error:", error);
            });

            const card1 = firstCard;
            const card2 = secondCard;

            setTimeout(() => {

                // Flip both cards face-down
                card1.classList.remove("flipped");
                card2.classList.remove("flipped");

                resetCards();

            }, 1000);

        }

    });

});


// Reset selected cards
function resetCards() {

    firstCard = null;
    secondCard = null;
    lockBoard = false;

}

// Show Level 5 Boss
function showBoss() {
    bossContainer.style.display = "block";
}

// Show Boss Incoming Message
function showBossMessage() {

    bossMessage.style.display = "block";

    // Hide the message after 3 seconds
    setTimeout(function() {
        bossMessage.style.display = "none";
    }, 3000);
}


// LEVEL 5 BOSS SHUFFLE
let bossShuffleInterval = null;

function startBossShuffle() {

    stopBossShuffle();

    if (currentLevel !== 5 || levelCompleted) return;

    bossShuffleInterval = setInterval(() => {

        if (currentLevel !== 5 || levelCompleted) return;


        // Play boss shuffle sounds
        laughSound.currentTime = 0;
        laughSound.play();

        shuffleSound.currentTime = 0;
        shuffleSound.play();

        secshuffSound.currentTime = 0;
        secshuffSound.play();

        const cardContainer = cards[0].parentElement;

        // Get current card positions
        const currentOrder = Array.from(
            cardContainer.querySelectorAll(".card")
        );

        // Get unmatched cards only
        const unmatchedCards = currentOrder.filter(card =>
            !card.classList.contains("matched")
        );

        // Shuffle unmatched cards
        for (let i = unmatchedCards.length - 1; i > 0; i--) {

            const randomIndex = Math.floor(Math.random() * (i + 1));

            [unmatchedCards[i], unmatchedCards[randomIndex]] =
            [unmatchedCards[randomIndex], unmatchedCards[i]];

        }

        // Keep matched cards in their positions
        let unmatchedIndex = 0;

        const newOrder = currentOrder.map(card => {

            if (card.classList.contains("matched")) {
                return card;
            }

            return unmatchedCards[unmatchedIndex++];
        });

        // Apply new card positions
        newOrder.forEach(card => {
            cardContainer.appendChild(card);
        });

    }, 5000);
}

function stopBossShuffle() {

    if (bossShuffleInterval !== null) {
        clearInterval(bossShuffleInterval);
        bossShuffleInterval = null;
    }

}


function startLevel5Timer() {
    clearInterval(level5TimerInterval);

    level5Time = 120;
    level5TimerDisplay.style.display = "block";

    function updateTimerDisplay() {
        let minutes = Math.floor(level5Time / 60);
        let seconds = level5Time % 60;

        level5TimerDisplay.textContent =
            String(minutes).padStart(2, "0") + ":" +
            String(seconds).padStart(2, "0");
    }

    updateTimerDisplay();

    level5TimerInterval = setInterval(() => {
    if (level5Time > 0) {
        level5Time--;
        updateTimerDisplay();
    }

    if (level5Time <= 0 && currentLevel === 5 && !levelCompleted) {
        clearInterval(level5TimerInterval);
        stopBossShuffle();

        gameOverMessage.style.display = "block";
        lockBoard = true;

        gameMusic.pause();
        bossMusic.pause();

        gameOverSound.currentTime = 0;
        gameOverSound.play();
    }
}, 1000);
}

    
// Save and display game results
function showGameResults() {

    // Get the final accumulated score
    const finalScore = totalAccumulatedScore;

    // Get the saved highest score
    let highestScore = Number(
        localStorage.getItem("matchingCardHighestScore")
    ) || 0;

    // Update highest score if needed
    if (finalScore > highestScore) {
        highestScore = finalScore;

        localStorage.setItem(
            "matchingCardHighestScore",
            highestScore
        );
    }

    // Display the scores using the correct HTML IDs
    highestScoreResult.textContent = highestScore;
    finalScoreResult.textContent = finalScore;
    totalMovesResult.textContent = totalMoves;

    // Display remaining time
    let minutes = Math.floor(level5Time / 60);
    let seconds = level5Time % 60;

    timeRemainingResult.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}


    // Congratulations Button
    winMessage.addEventListener("click", () => {
    playClickSound();

    // Play Game Results Sound
    gameResultsSound.currentTime = 0;
    gameResultsSound.play().catch(error => {
        console.log("Game Results sound error:", error);
    });

    screenTransition.classList.add("active");

    setTimeout(() => {

        // Hide the game screen
        gameContainer.style.display = "none";

        // Hide Congratulations
        winMessage.style.display = "none";

        // Show Results Page
        showGameResults();
        resultsPage.style.display = "flex";

        // Remove the black screen
        screenTransition.classList.remove("active");

    }, 1500);
});

// NEXT Button on Results Page
resultsNextButton.addEventListener("click", () => {
    playClickSound();

    // Stop Game Results Sound
    gameResultsSound.pause();
    gameResultsSound.currentTime = 0;

    screenTransition.classList.add("active");

    setTimeout(() => {

        // Hide results page
        resultsPage.style.display = "none";

        // Show Thank You Page
        thankYouPage.style.display = "block";

        // Play Thank You Page Music
        thankYouMusic.currentTime = 0;
        thankYouMusic.play().catch(error => {
            console.log("Thank You music error:", error);
        });

        screenTransition.classList.remove("active");

    }, 1500);
});

// Results and Thank You Back Buttons
const resultsBackButton = document.getElementById("resultsBackButton");
const thankYouBackButton = document.getElementById("thankYouBackButton");

// Return to Main Menu
function returnToMainMenu() {

    playClickSound();

    screenTransition.classList.add("active");

    setTimeout(() => {

        // Hide Results and Thank You pages
        resultsPage.style.display = "none";
        thankYouPage.style.display = "none";

        // Stop Results and Thank You music
        gameResultsSound.pause();
        gameResultsSound.currentTime = 0;

        thankYouMusic.pause();
        thankYouMusic.currentTime = 0;

        // Stop gameplay music
        gameMusic.pause();
        bossMusic.pause();

        // Return to Main Menu
        document.body.classList.remove("game-started");
        document.body.classList.remove("how-to-play-open");

        // Allow the player to click START again
        startButton.disabled = false;

        // Reset Boss Level Timer
        clearInterval(level5TimerInterval);
        level5TimerDisplay.style.display = "none";
        level5Time = 120;
        level5TimerDisplay.textContent = "02:00";

        // Remove the hidden inline display setting
        gameContainer.style.display = "";
        gameContainer.classList.remove("show-cards");

        // Play Main Menu Music
        backgroundMusic.currentTime = 0;
        backgroundMusic.play().catch(error => {
            console.log("Menu music error:", error);
        });

        // Remove black transition
        screenTransition.classList.remove("active");

    }, 1500);
}

// Results Back Button
resultsBackButton.addEventListener("click", returnToMainMenu);

// Thank You Back Button - Play Again
thankYouBackButton.addEventListener("click", () => {

    returnToMainMenu();

    // Reset the game to Level 1
    currentLevel = 1;
    levelDisplay.textContent = "LEVEL 1";

    // Reset all scores, moves, and lives
    score = 0;
    totalAccumulatedScore = 0;
    totalMoves = 0;
    moves = 0;
    matchedPairs = 0;

    scoreDisplay.textContent = 0;
    totalScoreDisplay.textContent = 0;
    updateMovesDisplay();

    lives = 9;
    updateLivesDisplay();

    // Enable the START button again
    startButton.disabled = false;

    // Reset game messages
    victoryMessage.style.display = "none";
    gameOverMessage.style.display = "none";
    winMessage.style.display = "none";
    showBossMessage();

    // Hide the final boss
    bossContainer.style.display = "none";

    // Stop boss effects and timer
    stopBossShuffle();
    clearInterval(level5TimerInterval);

    // Hide Boss Level Timer
    level5TimerDisplay.style.display = "none";
    level5Time = 120;
    level5TimerDisplay.textContent = "02:00";

    // Reset all cards to face-down
    cards.forEach(card => {
        card.classList.remove("flipped", "matched");
    });

    // Shuffle cards for the new game
    cardValues.sort(() => Math.random() - 0.5);

    cards.forEach((card, index) => {
        updateCardPicture(card, cardValues[index]);
    });

    resetCards();

});