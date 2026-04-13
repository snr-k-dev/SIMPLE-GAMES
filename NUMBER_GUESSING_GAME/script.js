let guess;
const submitButton=document.getElementById('submitButton');
const p1=document.getElementById('p1')

const minNumber=1;
const maxNumber=100;
const answer=Math.floor(Math.random()*(maxNumber-minNumber+1))+minNumber;
let attempts=0;
let running=true;

while (running){
    guess=document.getElementById('usernumber');
    if (!guess.trim()){
        p1.textContent=`Please input a number`;
    }
    else if(isNaN(guess)){
        p1.textContent=`${guess} is not a number`;
    }
    else{
        Number(guess)
    }
    
}