const gameContainer = document.getElementById("gameContainer");
const attemptsDisplay = document.getElementById("attempts");
const messageDisplay = document.getElementById("message");
const resetBtn = document.getElementById("resetBtn");
let cards = [];
let selectedCards = [];
let attempts = 0;
let matchedPairs = 0;
const symbols = ["🍎", "🍌", "🍇", "🍓", "🍉", "🥝", "🍒", "🍍"];
function initGame() {
    gameContainer.innerHTML = "";
    selectedCards = [];
    attempts = 0;
    matchedPairs = 0;
    attemptsDisplay.textContent = attempts;
    messageDisplay.textContent = "";
    cards = [...symbols, ...symbols];
    shuffle(cards);
    cards.forEach(symbol => {
        const card = createCard(symbol);
        gameContainer.appendChild(card);
    });
}
function createCard(symbol) {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.value = symbol;
    card.innerHTML = `
        <div class="card-inner">
            <div class="card-front">?</div>
            <div class="card-back">${symbol}</div>
        </div>
    `;
    card.addEventListener("click", () => handleCardClick(card));
    return card;
}
function shuffle(array) {
    array.sort(() => Math.random() - 0.5);
}
function handleCardClick(card) {
    if (
        card.classList.contains("flip") ||
        selectedCards.length === 2
    ) return;
    card.classList.add("flip");
    selectedCards.push(card);
    if (selectedCards.length === 2) {
        attempts++;
        attemptsDisplay.textContent = attempts;
        checkMatch();
    }
}
function checkMatch() {
    const [card1, card2] = selectedCards;
    if (card1.dataset.value === card2.dataset.value) {
        matchedPairs++;
        selectedCards = [];
        if (matchedPairs === symbols.length) {
            messageDisplay.textContent = "🎉 Congratulations! You matched all pairs!";
            disableCards();
        }
    } else {
        setTimeout(() => {
            card1.classList.remove("flip");
            card2.classList.remove("flip");
            selectedCards = [];
        }, 1000);
    }
}
function disableCards() {
    document.querySelectorAll(".card").forEach(card => {
        card.style.pointerEvents = "none";
    });
}
resetBtn.addEventListener("click", initGame);
initGame();
