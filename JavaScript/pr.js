console.log("hello");

const favMovie = "Avatar";
let guess = prompt("Guess my Favourite movie");

while(guess != favMovie){
    if(guess == "quit"){
        console.log("You quit game");
        break;
        }

        guess = prompt("Wrong guess please try again");
}

if(guess == favMovie){
    console.log("Congrats!!, Right Guess");
}