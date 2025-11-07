let squegame=[];
let squeuser=[];

let started=false;
let level=0;
let h2=document.querySelector("h2");
let btns=["yellow","red","blue","green"];

document.addEventListener("keypress",function(){
    if(started==false){
        console.log("Game is Started ");
        started=true;
        levelUp();
    }
      
});

 function gameFlash(btn){
    btn.classList.add("Flash");
    setTimeout( function(){
        btn.classList.remove("Flash");
    },250);
 }

 function userFlash(btn){
    btn.classList.add("userFlash");
    setTimeout( function(){
        btn.classList.remove("userFlash");
    },250);
 }

function levelUp(){
    squeuser=[];
    level++;
    h2.innerText=`Level ${level}`;
   
    let ranmIdx=Math.floor(Math.random()*3);
    let ranmColor=btns[ranmIdx];
    let ranmBtn=document.querySelector(`.${ranmColor}`);
    // console.log(ranmIdx);
    // console.log(ranmColor);
    // console.log(ranmBtn)
    squegame.push(ranmColor);
    console.log(squegame);
    gameFlash(ranmBtn);
}
function checkans(idx){
    // console.log(`Level ${level}`);
    // let idx=level-1;
    if(squegame[idx]===squeuser[idx]){
        // console.log("Same Value");
        if(squeuser.length===squegame.length){
            setTimeout(levelUp,1000)
        }
    }else{
        h2.innerHTML=`Game is Over! Your score was <b> ${level}</b> <br> Please press any key to start game again!.`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="#a2f292";
        },150)
       reset();
    }
}

function pressbtn(){
    console.log(this);
    let btn=this;
    userFlash(btn);
    let userColor=btn.getAttribute("id");
    // console.log(userColor);
    squeuser.push(userColor);
    console.log(squeuser);
    checkans(squeuser.length-1);
    

}

let allBtns=document.querySelectorAll(".btn");
for(btn1 of allBtns){
    btn1.addEventListener("click",pressbtn);
}

function reset(){
    started=false;
    squegame=[];
    squeuser=[];
    level=0;
}