let h2=document.querySelector('h2');

let gameSeq=[];
let userSeq=[];

let btns=['red','green','yellow','blue'];

let started=false;
let level=0;
let highestScore=0;

document.addEventListener('keypress',function(){
    if(started==false){
        console.log('game started');
        started=true;

        levelUp();
    }
})

function levelUp(){
    userSeq=[];
    level++;
    h2.innerText=`Level ${level}`;
    
    let randIdx=Math.floor(Math.random() * 4);
    let randColor=btns[randIdx];
    let randBtn=document.querySelector(`.${randColor}`);
    btnFlash(randBtn);
    gameSeq.push(randColor);
    console.log(gameSeq)
}

function btnFlash(btn){
    btn.classList.add('flash');
    setTimeout(() => {
        btn.classList.remove('flash');
    },150);
}

function userFlash(btn){
    btn.classList.add('userflash');
    setTimeout(() => {
        btn.classList.remove('userflash');
    },150);
}

function checkAns(idx){
    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length==gameSeq.length){
        setTimeout(levelUp,1000);
        }
    }else {
        h2.innerHTML=`GAME OVER! Your Score was <b>${level}</b>.<br>Press any key to Play Again.`;
        reset();
    }
}

function btnPress(){
    let btn=this;
    userFlash(btn);
    
    let userColor=btn.getAttribute('id');
    userSeq.push(userColor);

    checkAns(userSeq.length-1);
}

let allBtns=document.querySelectorAll('.btn');
for(btn of allBtns){
    btn.addEventListener('click',btnPress);
}

function reset(){
    started=false;
    gameSeq=[];
    level=0;
    let body=document.querySelector('body');
    body.classList.add('wrong');
    setTimeout(() => {
        body.classList.remove('wrong');
    },250);

}

// function randBtn(){
//     let randInd=Math.floor(Math.random()*4);
//     let randcolor=gameSeq[randInd];

// }

// let div=document.querySelector('#box');

// div.addEventListener("click",function(event){
//     if(event.target.className=='red'){
//         console.log('red button blicked')
//         event.target.classList.add('flash');
//         setTimeout(() => {
//         event.target.classList.remove('flash')
//     },150);
//         btnFlash();
//     }
//     else if(event.target.className=='green'){
//         console.log('green button clicked');
//         btnFlash();
//     }
//     else if(event.target.className=='yellow'){
//         console.log('yellow button clicked')
//         btnFlash();
//     }
//     else if(event.target.className=='blue'){
//         console.log('blue button clicked')
//         btnFlash();
//     }
// })
