function getRandomInt() {
  return Math.floor(Math.random() * 3) + 1;
}
let compChoise;
function getComputerChoice () {
    if (getRandomInt() === 1) {
        compChoise = 'Paper';
    }
    else if (getRandomInt() === 2){
        compChoise = 'Rock';
    }
    else {
        compChoise = 'Scissors';
    }
}

console.log(getComputerChoice());