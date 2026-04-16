const inputTextBox=document.getElementById('usernumber');
const submitButton=document.getElementById('submitButton');
const p1=document.getElementById('p1')
const refresh=document.getElementById('refresh');

const minNumber=1;
const maxNumber=100;
let answer=Math.floor(Math.random()*(maxNumber-minNumber+1))+minNumber;
let guess;
let attempts=0;
let running=true;

inputTextBox.placeholder=`Input a number from ${minNumber} to ${maxNumber} `;

submitButton.onclick=handleSubmit();
inputTextBox.addEventListener('keydown', function(){
    if (event.key==='Enter'){handleSubmit();}
})

function handleSubmit(){
    guess=inputTextBox.value;
    if (!guess.trim()){
        p1.textContent=`Please input a number`;
    }
    else if(isNaN(guess)){
        p1.textContent=`${guess} is not a number`;
    }
    else{
        guess=Number(guess)
        switch(true){
            case (guess>maxNumber):
                p1.textContent=`Please input a number less than or equal to ${maxNumber}`;
                break
            case (guess<minNumber):
                p1.textContent=`Please input a number greater than or equal to ${minNumber}`;
                break
            case (guess<answer):
                p1.textContent=`${guess} is too low, try again`;
                break
            case (guess>answer):
                p1.textContent=`${guess} is too high, try again `;
                break
            default:
                p1.textContent=`You are correct. ${guess} was the answer. It took you ${attempts} attempts`;
                answer=Math.floor(Math.random()*(maxNumber-minNumber+1))+minNumber;
                break 
        }
    }  
attempts++;
inputTextBox.value='';
inputTextBox.focus() ;
}

refresh.onclick=function(){
    answer=Math.floor(Math.random()*(maxNumber-minNumber +1))+minNumber;
    inputTextBox.value='';
    inputTextBox.focus();
    p1.textContent=''
    attempts=0;
}