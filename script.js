let maxNumber = 100;
let randomNumber = generateRandomNumber(maxNumber);
let attempts = 0;

// Load stats from localStorage
let gamesPlayed = parseInt(localStorage.getItem("gamesPlayed")) || 0;
let gamesWon = parseInt(localStorage.getItem("gamesWon")) || 0;
let bestScore = parseInt(localStorage.getItem("bestScore")) || null;

// Elements
const difficulty = document.getElementById("difficulty");
const rangeText = document.getElementById("rangeText");

const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const restartBtn = document.getElementById("restartBtn");

const attemptsDisplay = document.getElementById("attempts");
const bestScoreDisplay = document.getElementById("bestScore");

const gamesPlayedDisplay = document.getElementById("gamesPlayed");
const gamesWonDisplay = document.getElementById("gamesWon");
const statsBestScoreDisplay = document.getElementById("statsBestScore");

const message = document.getElementById("message");
const guessHistory = document.getElementById("guessHistory");

const winModal = document.getElementById("winModal");
const winText = document.getElementById("winText");
const playAgainBtn = document.getElementById("playAgainBtn");

// Initial display
updateStats();

difficulty.addEventListener("change", changeDifficulty);
guessBtn.addEventListener("click", checkGuess);
restartBtn.addEventListener("click", restartGame);
playAgainBtn.addEventListener("click", restartGame);

// Generate random number
function generateRandomNumber(limit) {
    return Math.floor(Math.random() * limit) + 1;
}

// Change difficulty
function changeDifficulty() {

    maxNumber = parseInt(difficulty.value);

    rangeText.textContent =
        `I'm thinking of a number between 1 and ${maxNumber}.`;

    restartGame();
}

// Check user's guess
function checkGuess() {

    const guess = parseInt(guessInput.value);

    if (isNaN(guess)) {
        message.textContent = "Please enter a valid number.";
        return;
    }

    if (guess < 1 || guess > maxNumber) {
        message.textContent =
            `Enter a number between 1 and ${maxNumber}.`;
        return;
    }

    attempts++;
    attemptsDisplay.textContent = attempts;

    addGuessChip(guess);

    if (guess < randomNumber) {

        message.textContent = " Too Low!";
        message.style.color = "#ea580c";

    }
    else if (guess > randomNumber) {

        message.textContent = "Too High!";
        message.style.color = "#dc2626";

    }
    else {

        gamesWon++;
        localStorage.setItem("gamesWon", gamesWon);

        if (bestScore === null || attempts < bestScore) {

            bestScore = attempts;
            localStorage.setItem("bestScore", bestScore);
        }

        updateStats();

        winText.textContent =
            `You guessed the number ${randomNumber} in ${attempts} attempts!`;

        winModal.style.display = "flex";

        guessBtn.disabled = true;
        guessInput.disabled = true;
    }

    guessInput.value = "";
}

// Add previous guess chip
function addGuessChip(value) {

    const chip = document.createElement("span");

    chip.textContent = value;

    guessHistory.appendChild(chip);
}

// Restart game
function restartGame() {

    if (attempts > 0 || guessHistory.children.length > 0) {
        gamesPlayed++;
        localStorage.setItem("gamesPlayed", gamesPlayed);
    }
    localStorage.setItem("gamesPlayed", gamesPlayed);

    updateStats();

    attempts = 0;
    attemptsDisplay.textContent = "0";

    randomNumber = generateRandomNumber(maxNumber);

    guessHistory.innerHTML = "";

    message.textContent = "Start Guessing...";
    message.style.color = "#2563eb";

    guessInput.value = "";
    guessInput.disabled = false;

    guessBtn.disabled = false;

    winModal.style.display = "none";
}

// Update statistics
function updateStats() {

    gamesPlayedDisplay.textContent = gamesPlayed;

    gamesWonDisplay.textContent = gamesWon;

    bestScoreDisplay.textContent =
        bestScore ? bestScore : "-";

    statsBestScoreDisplay.textContent =
        bestScore ? bestScore : "-";
}