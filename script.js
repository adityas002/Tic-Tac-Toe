let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset");
let msg  = document.querySelector(".winner");
let jeet = document.querySelector(".jeet");

let turnO = true;

const patterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
]

dis = (win) => {
    jeet.innerText = `Winner is ${win}!!`;
    msg.classList.remove("hide");

}

checkWinner = () => {
    for(pat of patterns){
        let ans1=boxes[pat[0]].innerHTML;
        let ans2=boxes[pat[1]].innerHTML;
        let ans3=boxes[pat[2]].innerHTML;
        if(ans1!=""&&ans2!=""&&ans3!=""){
            if(ans1==ans2 &&ans2==ans3){
                dis(ans1);
                boxes.forEach((bx) => {
                    bx.disabled = true;
                });
            }
        }
    }
}

boxes.forEach((bx) => {
    bx.addEventListener("click", () => {
        if (turnO) {
            bx.innerHTML = "O";
            turnO = false;
        }
        else {
            bx.innerHTML = "X";
            turnO = true;
        }
        bx.disabled = true;
        checkWinner();
    })
})

reset.addEventListener("click", () => {
    boxes.forEach((box) =>{
        box.innerHTML = "";
        box.disabled = false;
        msg.classList.add("hide");
    })
});

