let player = {
    name: "Devendra",
    chips: 200
}

let cards = []
let sum = 0
let hasBlackJack = false
let isAlive = false
let message = ""

let messageEl = document.getElementById("message-el")
let sumEl = document.getElementById("sum-el")
let cardEl = document.getElementById("card-el")
let playerEl = document.querySelector("#player-el")
let newcardBtn = document.querySelector("#new-card")
let startGameBtn = document.querySelector("#start-game")

let chipsCount = player.chips

function updatePlayerEl(outcome = "") {
    playerEl.textContent = `${player.name}: $${chipsCount}`

    // Remove old classes
    playerEl.classList.remove("chips-win", "chips-loss")

    if(outcome === "win") {
        playerEl.classList.add("chips-win")
    } else if(outcome === "loss") {
        playerEl.classList.add("chips-loss")
    }

    if (chipsCount < 10) {
        playerEl.textContent += " — You are running out of money, deposit some before starting a new game!"
        startGameBtn.classList.add("disabled")
    } else {
        startGameBtn.classList.remove("disabled")
    }
}

updatePlayerEl() // Initial display

function getRandomCard() {
    let randomNumber =  Math.floor(Math.random() * 13) + 1

    if(randomNumber === 1) {
        return 11
    } else if(randomNumber > 10) {
        return 10
    } else {
        return randomNumber
    }
}

function startGame() {
    if(chipsCount < 10) return

    isAlive = true
    hasBlackJack = false

    let firstCard = getRandomCard()
    let secondCard = getRandomCard()
    cards = [firstCard, secondCard]
    sum = firstCard + secondCard

    chipsCount -= 10
    updatePlayerEl()    
    renderGame()
}

function renderGame() {
    cardEl.textContent = "Cards: " + cards.join(" ")
    sumEl.textContent = "Sum: " + sum
    
    // for(let i = 0; i < cards.length; i++) {
    //     cardEl.textContent += cards[i] + " "
    // }
    
    if (sum < 21) {
        message = "Do you want to draw a new card?"
        newcardBtn.classList.remove("disabled")
    } else if (sum === 21) {
        message = "You've got Blackjack & you win 100 chips!"
        chipsCount += 100
        hasBlackJack = true
        updatePlayerEl("win")
        newcardBtn.classList.add("disabled")
    } else if(sum > 21) {
        message = "You're out of the game!"
        isAlive = false
        updatePlayerEl("loss")
        newcardBtn.classList.add("disabled")
    } else {
        updatePlayerEl()
    }

    messageEl.textContent = message
}

function newCard() {
    if(isAlive && !hasBlackJack) {
        let card = getRandomCard()
        sum += card
        cards.push(card)
        renderGame()
    } else {
        newcardBtn.classList.add("disabled")
    }
}

