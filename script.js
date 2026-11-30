/* JavaScript by Mariluz Contreras */

/* resetting when page is refreshed */
const navigation = performance.getEntriesByType("navigation")[0];

if (navigation && navigation.type === "reload") {
    localStorage.removeItem("loteriaPlayers");
    localStorage.removeItem("loteriaContribution");
}

/*Players Page */

/* local storage for players to be added and saved */

let players = JSON.parse (
    localStorage.getItem("loteriaPlayers")
) || [];

/* save players */
function savePlayers () {
    localStorage.setItem(
        "loteriaPlayers",
        JSON.stringify(players)
    );
}

/* create constants for players page */
const addPlayerForm = document.querySelector("#add-player-form");
const playersTableBody = document.querySelector("#players-table-body");
const totalPlayers = document.querySelector("#total-players");
const totalWinnings = document.querySelector("#total-winnings");

/* function to display players on screen */
function displayPlayers () {
    if (!playersTableBody) {
        return;
    }

    playersTableBody.innerHTML = "";

    players.forEach(function(player) {
        
        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = player.name;

        const winningsCell = document.createElement("td");
        winningsCell.textContent = "$" + player.winnings.toFixed(2);

        const actionCell = document.createElement("td");

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.type = "button";

        removeButton.addEventListener("click", function() {
            removePlayer(player.id);
        });

        actionCell.appendChild(removeButton);

        row.appendChild(nameCell);
        row.appendChild(winningsCell);
        row.appendChild(actionCell);

        playersTableBody.appendChild(row);
    });

    updatePlayerSummary();
    updateRoundPot();
}

/* adding players via the form */
if (addPlayerForm) {
    addPlayerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const playerNameInput = document.querySelector("#player-name");

        const playerName = playerNameInput.value.trim();

        if (playerName === "") {
            alert("Enter player name.");
            return;
        }

        const newPlayer = {
            id: crypto.randomUUID(), name: playerName, winnings: 0
        };

        players.push(newPlayer);

        savePlayers();
        displayPlayers();

        addPlayerForm.reset();

    });
}

/* remove players */
function removePlayer(playerId) {

    players = players.filter(function(player) {
        return player.id !== playerId;
    });

    savePlayers();
    displayPlayers();
}

/* summary of players */
function updatePlayerSummary() {
    if (totalPlayers) {
        totalPlayers.textContent = players.length;
    }

    if (totalWinnings) {
        let total = 0;

        players.forEach(function(player) {
            total += player.winnings;
        });

        totalWinnings.textContent = "$" + total.toFixed(2);
    }
}


/* Displaying players on Home page */

/* constant for list of players on home page */
const homePlayerList = document.querySelector("#home-player-list");

/* display players on home page */
function displayHomePlayers() {

    if (!homePlayerList) {
        return;
    }

    homePlayerList.innerHTML = "";

    if (players.length === 0) {
        const message = document.createElement("li");
        message.textContent = "No players added yet.";
        homePlayerList.appendChild(message);
        return;
    }

    players.forEach(function(player) {
        
        const listItem = document.createElement("li");

        listItem.textContent = player.name;

        homePlayerList.appendChild(listItem);
    });
}

/* initializing home player list */
displayHomePlayers();

/* Round Contributions */

/* load the contribution */
let contributionAmount = Number(
    localStorage.getItem("loteriaContribution")
) || 0;

/* create constants for the round contributions */
const contributionForm = document.querySelector("#contribution-form");
const contributionInput = document.querySelector("#contribution-amount");
const roundPot = document.querySelector("#round-pot");

/* calculate the round pot */
function updateRoundPot() {
    if (!roundPot) {
        return;
    }

    const totalPot = players.length * contributionAmount;

    roundPot.textContent = "$" + totalPot.toFixed(2);
}

/* event listener for the contribution form */
if (contributionForm) {
    
    contributionForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const amount = Number(contributionInput.value);

        if (!Number.isFinite(amount) || amount <= 0) {
            alert("Enter a valid contribution amount.");
            return;
        }

        contributionAmount = amount;

        localStorage.setItem(
            "loteriaContribution", contributionAmount
        );

        updateRoundPot();
    });
}

/* display the new round contribution and pot */
if (contributionInput) {
    contributionInput.value = contributionAmount || "";
}

updateRoundPot();

/* Card Caller */

/* create the constants for the page */

const currentCardImage = document.querySelector("#current-card-image");
const previousCardImage = document.querySelector("#previous-card-image");

const currentCardName = document.querySelector("#current-card-name");
const previousCardName = document.querySelector("#previous-card-name");
const calledCardName = document.querySelector("#called-card-name");

const nextCardButton = document.querySelector("#next-card");
const newGameButton = document.querySelector("#new-game");

const playAudioButton = document.querySelector("#play-audio");

const declareWinnerButton = document.querySelector("#declare-winner");
const winnerSelection = document.querySelector("#winner-selection");
const winnerPlayer = document.querySelector("#winner-player");
const confirmWinnerButton = document.querySelector("#confirm-winner");
const cancelWinnerButton = document.querySelector("#cancel-winner");

const activeGame = document.querySelector("#active-game");
const gameResults = document.querySelector("#game-results");
const winnerMessage = document.querySelector("#winner-message");
const winnerAmount = document.querySelector("#winner-amount");
const resultsTableBody = document.querySelector("#results-table-body");
const resultsCardsPlayed = document.querySelector("#results-cards-played");
const winningCard = document.querySelector("#winning-card");
const resultsTime = document.querySelector("#results-time");

const cardsCalledDisplay = document.querySelector("#cards-called");
const gamePlayerCount = document.querySelector("#game-player-count");

const gameTimerDisplay = document.querySelector("#game-timer");

/* constants for automatic calling and speed controls */
const autoCallOptions = document.querySelectorAll(
    'input[name="auto-call"]'
);

const gameSpeedOptions = document.querySelectorAll(
    'input[name="game-speed"]'
);

/* all loteria cards */
const cardNames = [
    "el_gallo",
    "el_diablito",
    "la_dama",
    "el_catrin",
    "el_paraguas",
    "la_sirena",
    "la_escalera",
    "la_botella",
    "el_barril",
    "el_arbol",
    "el_melon",
    "el_valiente",
    "el_gorrito",
    "la_muerte",
    "la_pera",
    "la_bandera",
    "el_bandolon",
    "el_violoncello",
    "la_garza",
    "el_pajaro",
    "la_mano",
    "la_bota",
    "la_luna",
    "el_cotorro",
    "el_borracho",
    "el_negrito",
    "el_corazon",
    "la_sandia",
    "el_tambor",
    "el_camaron",
    "las_jaras",
    "el_musico",
    "la_araña",
    "el_soldado",
    "la_estrella",
    "el_cazo",
    "el_mundo",
    "el_apache",
    "el_nopal",
    "el_alacran",
    "la_rosa",
    "la_calavera",
    "la_campana",
    "el_cantarito",
    "el_venado",
    "el_sol",
    "la_corona",
    "la_chalupa",
    "el_pino",
    "el_pescado",
    "la_palma",
    "la_maceta",
    "el_arpa",
    "la_rana"
];

function getCardImage(cardNumber) {

    const number = String(cardNumber).padStart(2, "0");

    const name = cardNames[cardNumber - 1];

    return "images/cards/" + number + "_" + name + ".jpg";
}

function getCardName(cardNumber) {

    const name = cardNames[cardNumber -1];

    return name.split("_").map(function(word) {

        return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    }).join(" ");
}

/* game variables */
let deck = [];
let calledCards = [];
let currentCard = null;
let previousCard = null;

/* variables for automatic calling */
let autoCallTimer = null;
let autoCallEnabled = false;
let callingSpeed = 5000;

/* variables for timer */
let gameTimer = null;
let elapsedSeconds = 0;
let gameStartTime = null;

/* variables for caller */
let audioEnabled = true;
let callingLanguage = "es-MX";

/* variable to winner selections */
let roundFinished = false;
let selectingWinner= false;

/* function to create the deck */
function createDeck() {
    deck = [];
    
    for (let i = 1; i <= 54; i++) {
        deck.push(i);
    }
}

/* function to shuffle the deck */
function shuffleDeck() {

    for (let i = deck.length - 1; i > 0; i--) {

        const randomIndex = Math.floor(
            Math.random() * (i + 1)
        );

        const temp = deck[i];

        deck[i] = deck[randomIndex];

        deck[randomIndex] = temp;
    }
}

/* displays current card in game */
function displayCurrentCard() {

    if (!currentCardImage || currentCard === null) {
        return;
    }

    const name = getCardName(currentCard);

    currentCardImage.src = getCardImage(currentCard);

    currentCardImage.alt = name;

    currentCardImage.hidden = false;

    if (currentCardName) {
        currentCardName.textContent = name;
    }

    if (calledCardName) {
        calledCardName.textContent = name;
    }
}

/* display previous card in game */
function displayPreviousCard() {

    if (!previousCardImage || previousCard === null) {
        return;
    }

    const name = getCardName(previousCard);

    previousCardImage.src = getCardImage(previousCard);

    previousCardImage.alt = name;

    previousCardImage.hidden = false;

    if (previousCardName) {
        previousCardName.textContent = name;
    }
}

/* function that announces the current card called */
function speakCard() {

    if (currentCard === null) {
        return;
    }

    if (!("speechSynthesis" in window)) {
        return;
    }

    const cardName = getCardName(currentCard);

    window.speechSynthesis.cancel();

    const announcement = new SpeechSynthesisUtterance(cardName);

    announcement.lang = callingLanguage;

    announcement.rate = 0.9;

    announcement.pitch = 1;

    announcement.volume = 1;

    window.speechSynthesis.speak(announcement);
}

/* function to call the next card */
function callNextCard() {

    if (roundFInished || selectingWinner) {
        return;
    }

    if (deck.length === 0) {
        alert("All cards have been called");
        return;
    }

    previousCard = currentCard;

    currentCard = deck.pop();

    calledCards.push(currentCard);

    displayCurrentCard();
    displayPreviousCard();

    if (cardsCalledDisplay) {
        cardsCalledDisplay.textContent = calledCards.length;
    }

    if (audioEnabled) {
        speakCard();
    }
}

/* function to start the automatic calling of the cards */
function startAutoCall () {

    if (roundFinished || selectingWinner) {
        return;
    }

    stopAutoCall();

    if (calledCards.length === 0) {

        startGame();

        autoCallEnabled = true;

        autoCallOptions.forEach(function(option) {
            option.checked = option.value === "on";
        });
    }

    if (deck.length === 0) {
        return;
    }

    autoCallTimer = setInterval(function() {

        if (deck.length === 0) {
            stopAutoCall();
            return;
        }

        callNextCard();

        if (deck.length === 0) {
            stopAutoCall();
        }
    }, callingSpeed);
}

/* function that stops the automatic calling of the cards */
function stopAutoCall() {

    clearInterval(autoCallTimer)

        autoCallTimer = null;
}

/* function that displays elapsed game time with timer */
function updateGameTimer () {
    if (!gameTimerDisplay) {
        return;
    }

    const minutes = Math.floor(elapsedSeconds / 60);

    const seconds = elapsedSeconds % 60;

    gameTimerDisplay.textContent = String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
}

/* function to tart the timer */

function startGameTimer() {

    if (gameTimer !== null) {
        return;
    }

    gameStartTime = Date.now();

    gameTimer = setInterval(function() {

        elapsedSeconds = Math.floor(
            (Date.now() - gameStartTime) / 1000
        );

        updateGameTimer();
    }, 1000);
}

/* fucntion to stop timer */
function stopGameTimer() {
    
    if (gameTimer !== null) {

        elapsedSeconds = Math.floor(
            (Date.now() - gameStartTime) / 1000
        );

        clearInterval(gameTimer);

        gameTimer = null;

        updateGameTimer();
    }
}

/* function to start new game */
function startGame() {

    resetGame();

    createDeck();

    shuffleDeck();

    callNextCard();

    startGameTimer();
}

/* function to reset the game */
function resetGame() {

    stopAutoCall();

    stopGameTimer();

    roundFinished = false;

    selectingWinner = false;

    autoCallEnabled = false;

    autoCallOptions.forEach(function(option) {
        option.checked = option.value === "off";
    });

    if (winnerSelection) {
        winnerSelection.hidden = true;
    }

    if (winnerPlayer) {
        winnerPlayer.value = "";
    }

    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }

    elapsedSeconds = 0;

    gameStartTime = null;

    updateGameTimer();

    deck = [];
    calledCards = [];

    currentCard = null;
    previousCard = null;

    if (currentCardImage) {
       
        currentCardImage.hidden = true;

        currentCardImage.removeAttribute("src");

        currentCardImage.alt = "No card called";
    }

    if (previousCardImage) {

        previousCardImage.hidden = true;

        previousCardImage.removeAttribute("src");

        previousCardImage.alt = "No previous card";
    }

    if (currentCardName) {

        currentCardName.textContent = "Ready to Play";
    }

    if (previousCardName) {

        previousCardName.textContent = "None";
    }

    if (calledCardName) {

        calledCardName.textContent = "None";
    }

    if (cardsCalledDisplay) {

        cardsCalledDisplay.textContent = "0";
    }
}

/* function to display winner selection */
function displayWinnerSelection() {

    if (roundFinished || selectingWinner) {
        return;
    }

    if (players.length === 0) {
        alert("Add players before declaring a winner.")
        return;
    }

    stopAutoCall();

    selectingWinner = true;

    winnerPlayer.innerHTML = '<option value="">Choose Player</option>';

    players.forEach(function(player) {
        const option = document.createElement("option");

        option.value = player.id;

        option.textContent = player.name;

        winnerPlayer.appendChild(option);
    });

    winnerSelection.hidden = false;
}

/* function to cancel the winner selection */
function cancelWinnerSelection() {

    winnerSelection.hidden = true;

    winnerPlayer.value = "";

    selectingWinner = false;

    if (autoCallEnabled) {
        startAutoCall();
    }
}

/* function that confirms the round winner */
function confirmWinner() {

    if (roundFinished || !selectingWinner) {
        return;
    }

    const selectedPlayerId = winnerPlayer.value;

    if (selectedPlayerId === "") {
        alert("Select a winner.");
        return;
    }

    const winner = players.find(function(player) {

        return player.id === selectedPlayerId;
    });

    if (!winner) {
        return;
    }

    roundFinished = true;

    selectingWinner = false;

    stopAutoCall();

    stopGameTimer();

    const totalPot = players.length * contributionAmount;

    winner.winnings += totalPot;

    savePlayers();

    winnerSelection.hidden = true;

    displayGameResults(winner, totalPot);
}

/* function that displays the game results */
function displayGameResults(winner, totalPot) {

    winnerMessage.textContent = winnner.name + "Wins!";

    winnerAmount.textContent = totalPot.toFixed(2);

    resultsCardsPlayed.textContent = calledCards.length;

    winningCard.textContent = getCardName(currentCard);

    resultsTime.textContent = gameTimerDisplay.textContent;

    resultsTableBody.innerHTML = "";

    players.forEach(function(player) {

        const row = document.createElement("tr");

        const nameCell = document.createElement("td");

        nameCell.textContent = player.name;

        const winningsCell = document.createElement("td");

        winningsCell.textContent = "$" + player.winnigs.toFixed(2);

        row.appendChild(nameCell);

        row.appendChild(winningsCell);

        resultsTableBody.appendChild(row);
    });

    activeGame.hidden = true;

    gameResults.hidden = false;
}

/* event listener to confirm a winner */
if (confirmWinnerButton) {

    confirmedWinnerButton.addEventListener("click", function() {

        confirmWinner();
    });
}

/* event listener for canceling a winner */
if (cancelWinnerButton) {
    
    cancelWinnerButton.addEventListener("click", function() {

        cancelWinnerSelection();
    });
}

/* event listener for playing the card called audio */
if (playAudioButton) {
    
    playAudioButton.addEventListener("click", function() {

        speakCard();
    });
}

/* next card button */
if (nextCardButton) {

    nextCardButton.addEventListener("click", function() {

        if (calledCards.length === 0) {
            startGame();
        } else {
            callNextCard();
        }
    });
}

/* new game button */
if (newGameButton) {

    newGameButton.addEventListener("click", function() {

        startGame();

        document.querySelector("#game-results").hidden = true;

        document.querySelector("#active-game").hidden = false;
    });
}

/* display the number of players on game page */
if (gamePlayerCount) {
    gamePlayerCount.textContent = players.length;
}

/* event listeners for the automatic calling */
autoCallOptions.forEach(function(option) {

    option.addEventListener("change", function() {

        autoCallEnabled = option.value === "on";

        if (autoCallEnabled) {
            startAutoCall();
        } else {
            stopAutoCall();
        }
    });
}); 

/* event listener for speed of calling cards */
gameSpeedOptions.forEach(function(option) {

    option.addEventListener("change", function() {

        if (option.value === "slow") {

            callingSpeed = 8000;
        } else if (option.value === "medium") {

            callingSpeed = 5000;
        } else if (option.value === "fast") {
            callingSpeed = 3000;
        }

        if (autoCallEnabled) {
            startAutoCall();
        }
    });
});

/* initialize the pages */
displayPlayers();
displayHomePlayers();
updateRoundPot();