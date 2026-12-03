/* JavaScript by Mariluz Contreras */

/* Players Page */

/* load saved players from local storage */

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
        removeButton.textContent = translateText("remove");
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
            alert(translateText("enterPlayerName"));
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
        message.textContent = translateText("noPlayers");
        homePlayerList.appendChild(message);
        return;
    }

    players.forEach(function(player) {
        
        const listItem = document.createElement("li");

        listItem.textContent = player.name;

        homePlayerList.appendChild(listItem);
    });
}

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
            alert(translateText("invalidContribution"));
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

/* Website Settings */

/* default settings */

const defaultSettings = {
    callSpeed: "medium",
    autoCalling: "off",
    cardVoice: "on",
    voiceVolume: 75,
    language: "en",
    deckStyle: "classic",
    cardNumbers: "off"
};

/* load the saved settings */
let settings = {
    ...defaultSettings, ...JSON.parse(localStorage.getItem("loteriaSettings") || "{}")
};

/* constants for the settings page */
const settingsForm = document.querySelector("#settings-form");
const settingsLanguage = document.querySelector("#settings-language");
const voiceVolume = document.querySelector("#voice-volume");
const deckStyle = document.querySelector("#deck-style");

/* constants for quick settings in home page */
const quickSettingsForm = document.querySelector("#quick-settings-form");
const homeLanguage = document.querySelector("#home-language");
const homeDeck = document.querySelector("#home-deck");
const chooseDeckButton = document.querySelector("#choose-deck");

/* constants for saved settings messages */
const settingsMessage = document.querySelector("#settings-message");
const quickSettingsMessage = document.querySelector("#quick-settings-message");
let settingsMessageTimer = null;

/* function that will save settings */
function saveSettings() {

    localStorage.setItem("loteriaSettings", JSON.stringify(settings));
}

/* function that displays a confirmation message when settings are saved */
function showSettingsMessage(messageElement) {

    if (!messageElement) {
        return;
    }

    clearTimeout(settingsMessageTimer);

    messageElement.textContent = "✓ " + translateText("settingsSaved");

    settingsMessageTimer = setTimeout(function() {

        messageElement.textContent = "";

    }, 3000);
}

/* function that will display the saved settings */
function displaySettings() {

    if (!settingsForm) {
        return;
    }

    settingsForm.elements["call-speed"].value = settings.callSpeed;

    settingsForm.elements["auto-calling-setting"].value = settings.autoCalling;

    settingsForm.elements["card-voice"].value = settings.cardVoice;

    voiceVolume.value = settings.voiceVolume;

    settingsLanguage.value = settings.language;

    deckStyle.value = settings.deckStyle;

    settingsForm.elements["card-numbers"].value = settings.cardNumbers;
}

/* function that displays saved settings on the home page */
function displayQuickSettings() {

    if (!quickSettingsForm) {
        return;
    }

    quickSettingsForm.elements["speed"].value = settings.callSpeed;

    homeLanguage.value = settings.language;

    homeDeck.value = settings.deckStyle;
}

/* event listener that saves settings */
if (settingsForm) {

    settingsForm.addEventListener("submit", function(event) {

        event.preventDefault();

        settings.callSpeed = settingsForm.elements["call-speed"].value;

        settings.autoCalling = settingsForm.elements["auto-calling-setting"].value;

        settings.cardVoice = settingsForm.elements["card-voice"].value;

        settings.voiceVolume = Number(voiceVolume.value);

        settings.language = settingsLanguage.value;

        settings.deckStyle = deckStyle.value;

        settings.cardNumbers = settingsForm.elements["card-numbers"].value;

        saveSettings();

        translateWebsite();

        showSettingsMessage(settingsMessage);
    });
}

/* event listener that saves the quick settings in home page */
if (quickSettingsForm) {

    quickSettingsForm.addEventListener("submit", function(event) {

        event.preventDefault();

        settings.callSpeed = quickSettingsForm.elements["speed"].value;

        settings.language = homeLanguage.value;

        settings.deckStyle = homeDeck.value;

        saveSettings();

        translateWebsite();

        displayHomePlayers();

        showSettingsMessage(quickSettingsMessage);
    });
}

/* event listener that chooses a deck */
if (chooseDeckButton) {
    
    chooseDeckButton.addEventListener("click", function() {

        window.location.href = "settings.html#deck-settings";
    });
}

/* Website Translation */

/* dictionary for the website to translate */
const translations = {

    en: {
        siteTitle: "Lotería Caller",
        home: "Home",
        players: "Players",
        game: "Game",
        settings: "Settings",

        gameSettings: "Game Settings",
        voiceAudio: "Voice/Audio",
        websiteLanguage: "Website Language",
        deckOptions: "Deck Options",
        callingSpeed: "Calling Speed",
        slow: "Slow",
        medium: "Medium",
        fast: "Fast",
        autoCall: "Auto Call",
        on: "On",
        off: "Off",
        cardVoice: "Card Voice",
        voiceVolume: "Voice Volume",
        languageDescription: "Select your preferred language for the website. Card announcements will remain in Spanish.",
        displayLanguage: "Display Language",
        deckStyle: "Deck Style",
        classic: "Classic",
        cardNumbers: "Show Numbers Next to Card Names",
        saveSettings: "Save Settings",
        settingsSaved: "Settings saved!",

        playersDescription: "Add players and track winnings",
        addPlayer: "Add Player",
        playerName: "Player Name",
        playerNamePlaceholder: "Enter player name",
        playerList: "Current Players",
        player: "Player",
        totalWon: "Total Won",
        action: "Actions",
        remove: "Remove",
        enterPlayerName: "Enter player name.",
        noPlayers: "No players added yet.",

        roundContributions: "Round Contributions",
        contributionDescription: "Set the amount that each player contributes for each round.",
        contributionAmount: "Contribution Amount ($)",
        setContribution: "Set Contribution",
        totalRoundPot: "Total Round Pot",
        invalidContribution: "Enter a valid contribution amount.",

        playerSummary: "Player Summary",
        totalPlayers: "Total Players",
        totalWinnings: "Total Winnings",

        playGame: "Play Game",
        startGame: "Start Game",
        backToHome: "Back to Home",

        gameCaller: "Game Caller",
        currentCard: "Current Card",
        readyToPlay: "Ready to Play",
        cardControls: "Card Controls",
        none: "None",
        playCardAudio: "Play Card Audio",
        nextCard: "Next Card",
        automaticCalling: "Automatic Calling",
        previousCard: "Previous Card",

        gameProgress: "Game Progress",
        deckProgress: "Deck Progress",
        cards: "Cards",
        timeElapsed: "Time Elapsed",

        roundWinner: "Round Winner",
        declareWinner: "Declare Winner",
        selectWinner: "Select Winner",
        choosePlayer: "Choose Player",
        confirmWinner: "Confirm Winner",
        cancel: "Cancel",

        amountWon: "Amount Won",
        playerWinnings: "Player Winnings",
        gameStats: "Game Stats",
        cardsPlayed: "Cards Played",
        winningCard: "Winning Card",
        timePlayed: "Time Played",
        playAgain: "Play Again?",
        newGame: "New Game",
        wins: "Wins!",

        allCardsCalled: "All cards have been called.",
        addPlayersFirst: "Add players before declaring a winner.",
        startGameFirst: "Start the game first.",
        selectWinnerAlert: "Select a winner.",

        noCardCalled: "No card called yet",
        noPreviousCard: "No previous card",

        managePlayers: "Manage Players",
        chooseDeck: "Choose Deck",
        gameSetup: "Game Setup",
        cardSpeed: "Card Speed",

        homeTitle: "Lotería - Home",
        playersTitle: "Lotería - Players",
        gameTitle: "Lotería - Game",
        settingsTitle: "Lotería - Settings",

        mainNavigation: "Main navigation",
        footerNavigation: "Footer navigation",
        settingsNavigation: "Settings navigation",

        resetSession: "Reset Game Session",
        resetDescription: "Clear all players, winnings, and round contributions. Your website preferences will remain saved.",
        resetWarning: "Are you sure? This action cannot be undone.",
        confirmReset: "Confirm Reset",
        sessionReset: "Game session reset!"
    },

    es: {
        siteTitle: "Cantador de Lotería",
        home: "Inicio",
        players: "Jugadores",
        game: "Juego",
        settings: "Configuración",

        gameSettings: "Configuración del Juego",
        voiceAudio: "Voz/Audio",
        websiteLanguage: "Idioma del Sitio Web",
        deckOptions: "Opciones de la Baraja",
        callingSpeed: "Velocidad del Cantador",
        slow: "Lenta",
        medium: "Media",
        fast: "Rápida",
        autoCall: "Canto Automático",
        on: "Activado",
        off: "Desactivado",
        cardVoice: "Voz de las Cartas",
        voiceVolume: "Volumen de Voz",
        languageDescription: "Selecciona tu idioma preferido para el sitio web. Las cartas se seguirán anunciando en español.",
        displayLanguage: "Idioma de Visualización",
        deckStyle: "Estilo de la Baraja",
        classic: "Clásico",
        cardNumbers: "Mostrar Números Junto a los Nombres de las Cartas",
        saveSettings: "Guardar Configuración",
        settingsSaved: "¡Configuración guardada!",

        playersDescription: "Agrega jugadores y lleva un registro de las ganancias",
        addPlayer: "Agregar Jugador",
        playerName: "Nombre del Jugador",
        playerNamePlaceholder: "Ingresa el nombre del jugador",
        playerList: "Jugadores Actuales",
        player: "Jugador",
        totalWon: "Total Ganado",
        action: "Acciones",
        remove: "Eliminar",
        enterPlayerName: "Ingresa el nombre del jugador.",
        noPlayers: "Aún no se han agregado jugadores.",

        roundContributions: "Aportaciones por Ronda",
        contributionDescription: "Establece la cantidad que aporta cada jugador por ronda.",
        contributionAmount: "Cantidad de Aportación ($)",
        setContribution: "Establecer Aportación",
        totalRoundPot: "Pozo Total de la Ronda",
        invalidContribution: "Ingresa una cantidad de aportación válida.",

        playerSummary: "Resumen de Jugadores",
        totalPlayers: "Total de Jugadores",
        totalWinnings: "Ganancias Totales",

        playGame: "Jugar",
        startGame: "Iniciar Juego",
        backToHome: "Volver al Inicio",

        gameCaller: "Cantador de Lotería",
        currentCard: "Carta Actual",
        readyToPlay: "Listo para Jugar",
        cardControls: "Controles de las Cartas",
        none: "Ninguna",
        playCardAudio: "Reproducir Audio de la Carta",
        nextCard: "Siguiente Carta",
        automaticCalling: "Canto Automático",
        previousCard: "Carta Anterior",

        gameProgress: "Progreso del Juego",
        deckProgress: "Progreso de la Baraja",
        cards: "Cartas",
        timeElapsed: "Tiempo Transcurrido",

        roundWinner: "Ganador de la Ronda",
        declareWinner: "Declarar Ganador",
        selectWinner: "Seleccionar Ganador",
        choosePlayer: "Elegir Jugador",
        confirmWinner: "Confirmar Ganador",
        cancel: "Cancelar",

        amountWon: "Cantidad Ganada",
        playerWinnings: "Ganancias de los Jugadores",
        gameStats: "Estadísticas del Juego",
        cardsPlayed: "Cartas Jugadas",
        winningCard: "Carta Ganadora",
        timePlayed: "Tiempo de Juego",
        playAgain: "¿Jugar de Nuevo?",
        newGame: "Nuevo Juego",
        wins: "¡Ganó!",

        allCardsCalled: "Se han cantado todas las cartas.",
        addPlayersFirst: "Agrega jugadores antes de declarar un ganador.",
        startGameFirst: "Inicia el juego primero.",
        selectWinnerAlert: "Selecciona un ganador.",


        noCardCalled: "Aún no se ha cantado ninguna carta",
        noPreviousCard: "No hay carta anterior",

        managePlayers: "Administrar Jugadores",
        chooseDeck: "Elegir Baraja",
        gameSetup: "Preparación del Juego",
        cardSpeed: "Velocidad de las Cartas",

        homeTitle: "Lotería - Inicio",
        playersTitle: "Lotería - Jugadores",
        gameTitle: "Lotería - Juego",
        settingsTitle: "Lotería - Configuración",

        mainNavigation: "Navegación principal",
        footerNavigation: "Navegación del pie de página",
        settingsNavigation: "Navegación de configuración",

        resetSession: "Reiniciar Sesión de Juego",
        resetDescription: "Elimina todos los jugadores, ganancias y aportaciones. Las preferencias del sitio web se conservarán.",
        resetWarning: "¿Estás seguro? Esta acción no se puede deshacer.",
        confirmReset: "Confirmar Reinicio",
        sessionReset: "¡Sesión de juego reiniciada!"
    }
};

/* function that translates the website */
function translateWebsite() {

    const language = settings.language;

    const selectedTranslations =
        translations[language] || translations.en;

    document.documentElement.lang =
        translations[language] ? language : "en";

    const translatableElements =
        document.querySelectorAll("[data-translate]");

    translatableElements.forEach(function(element) {

        const key = element.dataset.translate;

        if (selectedTranslations[key] !== undefined) {

            element.textContent = selectedTranslations[key];
        }
    });

    const translatablePlaceholders =
        document.querySelectorAll("[data-translate-placeholder]");

    translatablePlaceholders.forEach(function(element) {

        const key = element.dataset.translatePlaceholder;

        if (selectedTranslations[key] !== undefined) {

            element.placeholder = selectedTranslations[key];
        }
    });

    const translateAriaLabels = 
        document.querySelectorAll("[data-translate-aria]");

    translateAriaLabels.forEach(function(element) {

        const key = element.dataset.translateAria;

        if (selectedTranslations[key] !== undefined) {

            element.setAttribute(
                "aria-label",
                selectedTranslations[key]
            );
        }
    });
}

/* function that translates dynamic text */
function translateText(key) {

    const selectedTranslations = translations[settings.language] || translations.en;

    return selectedTranslations[key] || key;
}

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

/* traditional Loteria card deck */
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

    const accentedNames = {
        4: "El Catrín",
        10: "El Árbol",
        11: "El Melón",
        17: "El Bandolón",
        20: "El Pájaro",
        27: "El Corazón",
        28: "La Sandía",
        30: "El Camarón",
        32: "El Músico",
        40: "El Alacrán"
    };

    if (accentedNames[cardNumber]) {

        return accentedNames[cardNumber];
    }

    const name = cardNames[cardNumber - 1];

    return name.split("_").map(function(word) {

        return word.charAt(0).toUpperCase() +
            word.slice(1).toLowerCase();

    }).join(" ");
}

/* function that displays card names with optional numbers next to them */
function getCardDisplayName(cardNumber) {

    const name = getCardName(cardNumber);

    if (settings.cardNumbers === "on") {

        const number = String(cardNumber).padStart(2, "0");

        return number + " - " + name;
    }

    return name;
}

/* game variables */
let deck = [];
let calledCards = [];
let currentCard = null;
let previousCard = null;

/* variables for automatic calling */
let autoCallTimer = null;
let autoCallEnabled = settings.autoCalling === "on";
let callingSpeed = {
    slow: 8000,
    medium: 5000,
    fast: 3000
}[settings.callSpeed] || 5000;

/* variables for timer */
let gameTimer = null;
let elapsedSeconds = 0;
let gameStartTime = null;

/* variables for caller */
let audioEnabled = settings.cardVoice === "on";
const callingLanguage = "es-MX";

/* variables for winner selections */
let roundFinished = false;
let selectingWinner = false;

/* function to create the deck */
function createDeck() {

    deck = [];

    for (let i = 1; i <= cardNames.length; i++) {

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
    currentCardImage.lang = "es";

    currentCardImage.hidden = false;

    if (currentCardName) {
        currentCardName.removeAttribute("data-translate");
        currentCardName.textContent = getCardDisplayName(currentCard);
        currentCardName.lang = "es";
    }

    if (calledCardName) {
        calledCardName.removeAttribute("data-translate");
        calledCardName.textContent = getCardDisplayName(currentCard);
        calledCardName.lang = "es";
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

    previousCardImage.lang = "es";

    previousCardImage.hidden = false;

    if (previousCardName) {
        previousCardName.removeAttribute("data-translate");
        previousCardName.textContent = getCardDisplayName(previousCard);
        previousCardName.lang = "es";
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

    announcement.volume = settings.voiceVolume / 100;

    window.speechSynthesis.speak(announcement);
}

/* function to call the next card */
function callNextCard() {

    if (roundFinished || selectingWinner) {
        return;
    }

    if (deck.length === 0) {
        alert(translateText("allCardsCalled"));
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

    clearInterval(autoCallTimer);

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

/* function to start the timer */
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

/* function to stop timer */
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

        currentCardImage.src = getCardImage(1);

        currentCardImage.alt = translateText("noCardCalled");

        currentCardImage.removeAttribute("lang");
    }

    if (previousCardImage) {

        previousCardImage.hidden = true;

        previousCardImage.src = getCardImage(1);

        previousCardImage.alt = translateText("noPreviousCard");

        previousCardImage.removeAttribute("lang");
    }

    if (currentCardName) {
        currentCardName.dataset.translate = "readyToPlay";

        currentCardName.removeAttribute("lang");

        currentCardName.textContent = translateText("readyToPlay");
    }

    if (previousCardName) {
        previousCardName.dataset.translate = "none";

        previousCardName.removeAttribute("lang");

        previousCardName.textContent = translateText("none");
    }

    if (calledCardName) {
        calledCardName.dataset.translate = "none";

        calledCardName.removeAttribute("lang");

        calledCardName.textContent = translateText("none");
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
        alert(translateText("addPlayersFirst"));
        return;
    }

    if (currentCard === null) {
        alert(translateText("startGameFirst"));
        return;
    }

    stopAutoCall();

    selectingWinner = true;

    winnerPlayer.innerHTML = "";

    const defaultOption = document.createElement("option");

    defaultOption.value = "";

    defaultOption.textContent = translateText("choosePlayer");

    winnerPlayer.appendChild(defaultOption);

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
        alert(translateText("selectWinnerAlert"));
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

    if (settings.language === "es") {

        winnerMessage.textContent = "¡" + winner.name + " ganó!";

    } else {

        winnerMessage.textContent = winner.name + " " + translateText("wins");
    }

    winnerAmount.textContent = totalPot.toFixed(2);

    resultsCardsPlayed.textContent = calledCards.length;

    winningCard.removeAttribute("data-translate");
    winningCard.textContent = getCardDisplayName(currentCard);
    winningCard.lang = "es";

    resultsTime.textContent = gameTimerDisplay.textContent;

    resultsTableBody.innerHTML = "";

    players.forEach(function(player) {

        const row = document.createElement("tr");

        const nameCell = document.createElement("td");

        nameCell.textContent = player.name;

        const winningsCell = document.createElement("td");

        winningsCell.textContent = "$" + player.winnings.toFixed(2);

        row.appendChild(nameCell);

        row.appendChild(winningsCell);

        resultsTableBody.appendChild(row);
    });

    activeGame.hidden = true;

    gameResults.hidden = false;
}

/* event listener to declare a winner */
if (declareWinnerButton) {

    declareWinnerButton.addEventListener("click", function() {

        displayWinnerSelection();
    });
}

/* event listener to confirm a winner */
if (confirmWinnerButton) {

    confirmWinnerButton.addEventListener("click", function() {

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
            if (autoCallEnabled) {
                startAutoCall();
            } else {
                startGame();
            }
            
        } else {
            callNextCard();
        }
    });
}

/* new game button */
if (newGameButton) {

    newGameButton.addEventListener("click", function() {

        startGame();

        if (settings.autoCalling === "on") {
            autoCallEnabled = true;

            autoCallOptions.forEach(function(option) {
                option.checked = option.value === "on";
            });

            startAutoCall();
        }

        gameResults.hidden = true;

        activeGame.hidden = false;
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

/* display the saved game preferences */
function applyGameSettings() {
    
    autoCallOptions.forEach(function(option) {

        option.checked = option.value === settings.autoCalling;
    });

    gameSpeedOptions.forEach(function(option) {

        option.checked = option.value === settings.callSpeed;
    });
}

/* constants for reset the game session */
/* Game session reset controls */
const resetSessionButton = document.querySelector("#reset-session-button");
const resetConfirmation = document.querySelector("#reset-confirmation");
const confirmResetButton = document.querySelector("#confirm-reset");
const cancelResetButton = document.querySelector("#cancel-reset");
const resetMessage = document.querySelector("#reset-message");

let resetMessageTimer = null;

/* function to clear the current game session */
function resetSession() {

    players = [];

    const resetMessage = document.querySelector("#reset-message");

    let resetMessageTimer = null;

    contributionAmount = 0;

    localStorage.removeItem("loteriaPlayers");

    localStorage.removeItem("loteriaContribution");

    resetGame();

    if (resetConfirmation) {
        resetConfirmation.hidden = true;
    }

    if (resetMessage) {
        clearTimeout(resetMessageTimer);

        resetMessage.textContent =
            "✓ " + translateText("sessionReset");

        resetMessageTimer = setTimeout(function() {
            resetMessage.textContent = "";
        }, 3000);
    }
}

/* reset confirmation displays */
if (resetSessionButton && resetConfirmation) {

    resetSessionButton.addEventListener("click", function() {

        if (resetMessage) {
            clearTimeout(resetMessageTimer);
            resetMessage.textContent = "";
        }

        resetConfirmation.hidden = false;
    });
}

if (confirmResetButton) {

    confirmResetButton.addEventListener("click", function() {

        resetSession();
    });
}

if (cancelResetButton) {

    cancelResetButton.addEventListener("click", function() {

        resetConfirmation.hidden = true;
    });
}

/* initialize the pages */
displayPlayers();
displayHomePlayers();
updateRoundPot();
displaySettings();
displayQuickSettings();
applyGameSettings();
translateWebsite();