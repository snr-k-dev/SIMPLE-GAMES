const inputTextBox=document.getElementById('usernumber');
const submitButton=document.getElementById('submitButton');
const p1=document.getElementById('p1')

const minNumber=1;
const maxNumber=100;
const answer=Math.floor(Math.random()*(maxNumber-minNumber+1))+minNumber;
let guess;
let attempts=0;
let running=true;

inputTextBox.placeholder=`Input a number from ${minNumber} to ${maxNumber} `;

submitButton.onclick=function(){
    guess=inputTextBox.value;
    if (!guess.trim()){
        p1.textContent=`Please input a number`;
    }
    else if(isNaN(guess)){
        p1.textContent=`${guess} is not a number`;
    }
    else{
        Number(guess)
    }

    guess.text
    
}