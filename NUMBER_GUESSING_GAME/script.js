let guess=document.getElementById('usernumber');
const submitButton=document.getElementById('submitButton');
const p1=document.getElementById('p1')

const minNumber=1;
const maxNumber=100;
const answer=Math.floor(Math.random()*(maxNumber-minNumber+1))+minNumber;
let attempts=0;
let running=true;