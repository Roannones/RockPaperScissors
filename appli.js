getComputerChoice=function(){
    let a = parseInt(Math.random()*10);
    if(a%3 ==0){
        return "rock";
    }
    if(a%3 ==1){
        return "paper";
    }
    if(a%3 ==2){
        return "scissor";

    }
        
}
getHumanChoice=function(){
    let HumanChoice = window.prompt("Choose Rock, Paper or scissor");
    return HumanChoice.toLowerCase();

};
let humanScore = 0;
let computerScore=0;

playRound = function(computerChoice,humanChoice){
    if(humanChoice=="paper" && computerChoice=="scissor"){
        computerScore++;
        return ("You lose! "+ computerChoice + " beat " + humanChoice)
    }  
    else if(humanChoice=="scissor" && computerChoice=="rock"){
        computerScore++;
        return ("You lose! "+ computerChoice + " beat " + humanChoice)
    } 
    else if (humanChoice=="rock" && computerChoice=="paper"){
        computerScore++;
        return ("You lose! "+ computerChoice + " beat " + humanChoice)
    }else if(humanChoice==computerChoice){
        return ("No winner")
    }else{
        humanScore++;
        return ("You win! "+ humanChoice + " beat " + computerChoice)
    }
};

playGame = function(){
    for (let index = 0; index < 5; index++) {
        let humanselection=getHumanChoice();
        let computerselection=getComputerChoice();
        console.log(playRound(computerselection,humanselection));         
    }

}


playGame();
console.log("computer score : " + computerScore + " vs your score " + humanScore)