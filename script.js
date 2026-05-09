

const playerDisplay = document.getElementById('pchoicedisp');
const compDisplay = document.getElementById('cchoicedisp');
const resultDisplay = document.getElementById('result');
const choices = ['rock', 'paper', 'scissors'];

const playerScoreDisp = document.getElementById('pScoreDisp');
const compScoreDisp = document.getElementById('cScoreDisp');
let playerScore = 0;
let compScore = 0;

function play(playerChoice) {
    
    const compChoice = choices[Math.floor(Math.random() * 3)];
    let result = "";
    
    if(playerChoice === compChoice) {
        result = 'Draw!';
    }
    else{
        switch (playerChoice) {
            case 'rock':
                result = (compChoice === 'scissors') ?"Player wins!":"Computer wins!";
                break;
        
            case 'paper':
                result = (compChoice === 'rock') ?"Player wins!":"Computer wins!";
                break;
        
            case 'scissors':
                result = (compChoice === 'paper') ?"Player wins!":"Computer wins!";
                break;
        }
    }
    playerDisplay.textContent = `Player: ${playerChoice}`;
    compDisplay.textContent = `Computer: ${compChoice}`;
    resultDisplay.textContent = result;

    switch(result) {
        case 'Player wins!':
            resultDisplay.style.color = 'green';
            playerScore++;
            playerScoreDisp.textContent = `Player: ${playerScore}`;
            break;
        case 'Computer wins!':
            resultDisplay.style.color = 'red';
            compScore++;
            compScoreDisp.textContent = `Computer: ${compScore}`;
            break;
        case 'Draw!':
            resultDisplay.style.color = 'blue';
            break;
    }
}

