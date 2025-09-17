let boxes = document.querySelectorAll(".box");
let resetbutton = document.querySelector("#reset-btn");
let newgamebtn = document.querySelector("#new-game-btn");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turn_O = true; // player-X , player-O
let moveCount = 0; 

const winpatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 4, 6],
    [2, 5, 8],
    [3, 4, 5],
    [6, 7, 8],
];

const resetgame = () => {
    turn_O = true;
    moveCount = 0;
    enableboxes();
    msgcontainer.classList.add("hide");

}

boxes.forEach((box) => {
    box.addEventListener("click", () =>{
        if(turn_O === true){
            box.innerText = "O";
            turn_O = false;
        }
        else{
            box.innerText = "X";
            turn_O = true;
        }
        box.disabled = true;
        moveCount++;
        checkwinner();
    });
});

const disableboxes = () => {
    for(let box of boxes){
        box.disabled = true;
    }
}

const enableboxes = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
}

const showWinner = (winner) => {
    msg.innerText = ` 🎉 Congratulations, Winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disableboxes();
}

const showDraw = () => {
    msg.innerText = "😅 It's a Draw!";
    msgcontainer.classList.remove("hide");
}

const checkwinner = () => {
    for(let pattern of winpatterns){

        let position1 = boxes[pattern[0]].innerText;
        let position2 = boxes[pattern[1]].innerText;
        let position3 = boxes[pattern[2]].innerText;

        if(position1 != "" && position2 != "" && position3 != ""){

            if(position1 === position2 && position2 === position3){
                showWinner(position1);
                return;
            }
        }
    }

    if(moveCount === 9){
        showDraw();
    }
};

newgamebtn.addEventListener("click" , resetgame);
resetbutton.addEventListener("click" , resetgame);