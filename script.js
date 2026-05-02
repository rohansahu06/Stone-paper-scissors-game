let userscore = 0;
let compscore = 0;


const choises = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

// select random choise for game continue

const gencompchoice = () => {
    const options = ["rock", "paper","scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options [randIdx];

}
 const drawgame = () => {
   
    msg.innerText = ("game was draw Now..! paly again");
    msg.style.backgroundColor = "purple";
 }
  const userscorepara = document.querySelector("#user-score");
   const compscorepara = document.querySelector("#comp-score");
 const showwinner =  (userwin, userChoice, compchoice) => {
    if(userwin) {

       userscore++;
       userscorepara.innerText = userscore;
        msg.innerText = (`you win the game! your ${userChoice} beats ${compchoice}`);
        msg.style.backgroundColor = "green";
    
    } else{
       compscore++;
        compscorepara.innerText = compscore;
        msg.innerText = (`you lose the game. ${compchoice} beats your ${userChoice}`);
         msg.style.backgroundColor = "red";
    }

 }

const playGame = (userChoice) => {
   
    // generate computer choice
    const compchoice = gencompchoice();
    
   
    if(userChoice === compchoice) {
        drawgame();
    }else {
       let userwin = true;
       if(userChoice === "rock"){
       userwin = compchoice === "paper" ? false : true;
 } else if(userChoice === "paper") {
    userwin = compchoice === "scissors" ? false : true;
 } else{
    userwin = compchoice === "rock" ? false : true;
 }
 showwinner(userwin, userChoice,compchoice);
}}

choises.forEach((choice) => {
    choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id")
    playGame(userChoice);
    });
});


