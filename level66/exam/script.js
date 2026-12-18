let number = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess() {
    let input = document.getElementById("guess");
    let guess = Number(input.value);
    let message = document.getElementById("message");

    if (input.value === "" || guess < 1 || guess > 100) {
        message.textContent = "Enter a number from 1 to 100!";
        return;
    }

    if (attempts >= 5){
        message.textContent = "Game over! Press Restart.";
        return;
    }

    attempts++
    document.getElementById("attempts").textContent = attempts;

    if (guess < number) {
        message.textContent = "Too low!";
    } else if (guess > number) {
        message.textContent = "Too high!";
    } else {
        message.textContent = "Correct! You won!"
        return;
    }

    if (attempts === 5){
        message.textContent += "The number was" + number;
    }
}

function restartGame(){
    number = Math.floor(Math.random() * 100) + 1;
    attempts = 0;

    document.getElementById("guess").value ="";
    document.getElementById("message").textContent = "";
    document.getElementById("attempts").textContent = "0";
}