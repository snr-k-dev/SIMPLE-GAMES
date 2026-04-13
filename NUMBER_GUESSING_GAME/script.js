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
        switch(true){
            case (guess>maxNumber):
                p1.textContent=`Please input a number less than or equal to ${maxNumber}`;
                break
            case (guess<minNumber):
                p1.textContent=`Please input a number greater than or equal to ${minNumber}`;
                break
            case (guess>minNumber && guess<answer):
                p1.textContent=`${guess} is too low, try again`;
                break
            case (guess<maxNumber && guess>answer):
                p1.textContent=`${guess} is too low, try again `;
                break
            default:
                p1.textContent=`You are correct.${guess} was the answer`;
                break 
        }
    }


    
}