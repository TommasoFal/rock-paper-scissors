function getRandomInt() {
  return Math.floor(Math.random() * 3) + 1;
}
let compChoise;
function getComputerChoice () {
    if (getRandomInt() === 1) {
        return compChoise = 'Paper';
    }
    else if (getRandomInt() === 2) {
        return compChoise = 'Rock';
    }
    else {
        return compChoise = 'Scissors';
    }
}

console.log(getComputerChoice());