var jsguess = Math.floor(Math.random() * 100) + 1;

var countdownremain =  7;

var previousguess = [];

var gameOver = false;

function guessNumber(){
    if(gameOver === true){
        alert("you have exceeded your guessess!");
        return;
    }
     if (Number(document.getElementById("guess").value) > 100){
    alert("Number can't be more than 100");
    return;
   }

    var inputguess = Number(document.getElementById("guess").value) ;
    var compare = "";

    if(inputguess === Number()){
        compare = "Guess a number";
    }
    else if(inputguess > jsguess){
        compare = "Too high";
    }else if(inputguess < jsguess){
        compare = "Too low";
    }
    else{
        compare = "Correct";
        alert("hurray!!, correct");
        return;
    }
    document.getElementById("jsguessans").innerHTML = compare;

    
    countdownremain -= 1;
    
    document.getElementById("countdown").textContent = countdownremain;

    previousguess.push(inputguess);
    var mains = previousguess.join(", ");
    document.getElementById("previous").innerHTML = mains

    if(countdownremain === 0){
        gameOver = true;
        document.getElementById("jsguessans").innerHTML = "Failed!!, restart and try again"
        return;
    }
}
