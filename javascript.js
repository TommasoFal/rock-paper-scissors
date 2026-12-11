let humanScore = 0;
let computerScore = 0;

function getComputerChoice () {
    const random = Math.floor(Math.random() * 3) + 1;
    if (random === 1) {
        return 'rock';
    }
    else if (random === 2) {
        return 'paper';
    }
    else {
        return 'scissors';
    }
}

function getHumanChoice() {
    let input = prompt('Play').toLowerCase();
    return input;
}

function playRound(computerChoice, humanChoice) {
    if (computerChoice === humanChoice){
        console.log('you`re even for this round');
    }
    else if (computerChoice === 'rock' && humanChoice === 'paper'){
        console.log('You win this round! Paper beats Rock');
        humanScore++;
    }
    else if (computerChoice === 'rock' && humanChoice === 'scissors'){
        console.log('You lose this round! Rock beats Scissors');
        computerScore++;
    }    
    else if (computerChoice === 'paper' && humanChoice === 'rock'){
        console.log('You lose this round! Paper beats Rock');
        computerScore++;
    }
    else if (computerChoice === 'paper' && humanChoice === 'scissors'){
        console.log('You win this round! Scissors beats Paper');
        humanScore++;
    }
    else if (computerChoice === 'scissors' && humanChoice === 'paper'){
        console.log('You lose this round! Scissors beats Paper');
        computerScore++;
    }
    else if (computerChoice === 'scissors' && humanChoice === 'rock'){
        console.log('You win this round! Rock beats Scissors');
        humanScore++;
    }
    console.log('your choice:', humanChoice);
    console.log('computer`s choice:', computerChoice);
}



function playGame() {
    for (let i = 0; i < 5; i++) {
        console.log(`Round ${i + 1}`);
        const computerSelection = getComputerChoice();
        const humanSelection = getHumanChoice();
        playRound(computerSelection, humanSelection);

        console.log(`Score -- You: ${humanScore} | Computer: ${computerScore}`);
    }

    if (humanScore > computerScore) {
        console.log('Game Over: You win the game!');
    } else if (computerScore > humanScore) {
        console.log('Game Over: Computer wins the game!');
    } else {
        console.log("Game Over: It's a tie!");
    }
}

playGame();

