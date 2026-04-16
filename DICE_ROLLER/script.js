const inputTextBox=document.getElementById('dice');
const rollButton=document.getElementById('rollButton');
const resetButton=document.getElementById('resetButton');
const resultDiv=document.getElementById('result');
const imagesDiv=document.getElementById('images');

rollButton.onclick=function(){
    let numberOfDice=inputTextBox.value;
    let values=[];
    let images=[];
    for(let i=0; i<numberOfDice;i++){
        let randomNumber=Math.floor(Math.random()*6)+1;
        values.push(randomNumber);
        images.push(`<img src="DICE_IMAGES/dice-${randomNumber}-black.png" alt="dice with ${randomNumber}">`)
    }

    resultDiv.textContent=`dice: ${values.join(', ')}`;
    imagesDiv.innerHTML=images.join('');

}

resetButton.onclick=function(){
    inputTextBox.value=1;
    resultDiv.textContent='';
    imagesDiv.innerHTML='';
}