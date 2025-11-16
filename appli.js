let humanScore = 0;
let computerScore=0;
let index=1;
const rock =document.querySelector("#Rock");
rock.addEventListener("click",()=>playGame("rock",index));
const scissor=document.querySelector("#Scissor");
scissor.addEventListener("click",()=>playGame("scissor",index));
const paper =document.querySelector("#Paper");
paper.addEventListener("click",()=>playGame("paper",index));
const container=document.querySelector(".container");
const gameValue= document.createElement("div");
const FinalegameValue= document.createElement("div");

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

playGame = function(humanselection){
    if(index<5){
        let computerselection=getComputerChoice();
        gameValue.textContent=playRound(computerselection,humanselection);
        container.appendChild(gameValue);
   
    }
    if(index==5){
        FinalegameValue.textContent=("computer score : " + computerScore + " vs your score " + humanScore);
        container.appendChild(FinalegameValue);
    } 
    index++;        
}
    
