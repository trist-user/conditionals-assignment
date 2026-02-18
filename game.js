let randomNumber = Math.floor(Math.random() * 10) + 1;
let userGuess = Number(prompt("play stupid games, win stupid prizes: guess number 1-10, 999 is to exit"));
let attempts = 0;

while (userGuess != randomNumber){
    attempts ++;
    if (userGuess > 10 && userGuess < 999 || userGuess > 999 || userGuess < 1 || typeof userGuess === "yo") {
        alert("gangalang, that aint what i asked for");
        userGuess = Number(prompt("play stupid games, win stupid prizes: guess number 1-10, 999 is to exit"));
    } else if (userGuess == 999){
        alert("hmmph, go ahead and leave then... I didn't want you to play anyway >:P");
        break;
    } else if (userGuess > randomNumber){
        alert("a little too high, try again");
        userGuess = Number(prompt("play stupid games, win stupid prizes: guess number 1-10, 999 is to exit"));
    } else if (userGuess < randomNumber){
        alert("a little too low, try again");
        userGuess = Number(prompt("play stupid games, win stupid prizes: guess number 1-10, 999 is to exit"));
    }
}
if(userGuess == randomNumber){
    alert("woah would you like at that WINNER WINNER! it kinda took you "+ attempts +" times to get it tho... (kinda an L still)")
}