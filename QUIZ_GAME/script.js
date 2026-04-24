//START SCREEN
const startScreen = document.getElementById("start-screen");
const startButton = document.getElementById("start-button");
startButton.addEventListener("click",startQuiz);
//quiz screen necessities to be in this part.
const quizScreen = document.getElementById("quiz-screen");
const scoreSpan = document.getElementById("score");
let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    startScreen.classList.remove("active");
    quizScreen.classList.add("active");
    //reset buttons for reset button functionality
    scoreSpan.textContent = 0;
    currentQuestionIndex = 0;
    score = 0;
    showQuestion()
}

//QUIZ SCREEN
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const progressBar = document.getElementById("progress");
let answerDisabled = false;


function showQuestion(){

    answerDisabled = false;

    const currentQuestion = quizQuestions[currentQuestionIndex];//getting question
    questionText.textContent = currentQuestion.question;//showing the question
    currentQuestion.answers.forEach(answer => {
        const button = document.createElement('button');
        button.textContent = answer.text;
        button.classList.add('answer-btn');
        button.addEventListener('click',selectAnswer);
        button.dataset.correct = answer.correct;
        answersContainer.appendChild(button);
    })//getting the answer buttons
    //progress bar
    const progressPercent = (currentQuestionIndex/quizQuestions.length) * 100;
    progressBar.style.width = progressPercent + '%';
}

function selectAnswer(event){
    if (answerDisabled){
        return
    }
    answerDisabled = true;

    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct === 'true';

    Array.from(answersContainer.children).forEach(button => {
        if (button.dataset.correct === 'true'){
            button.classList.add('correct');
        }
        else if (button == selectedButton){
            button.classList.add('incorrect');
        }
    })

    if (isCorrect){
        score++;
        scoreSpan.textContent = score;
    }

    setTimeout(() =>{
        currentQuestionIndex++;
        if (currentQuestionIndex< quizQuestions.length){
            showQuestion();
        }
        else{
            showResults();
        }} ,1000
    )

}
//RESULT SCREEN
const resultScreen = document.getElementById("result-screen");
const finalScoreSpan = document.getElementById("final-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const maxScoreSpan = document.getElementById("max-score");

function showResults(){

}

const quizQuestions = [
  {
    question: "What is the capital of France?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
    ],
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false },
    ],
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
    ],
  },
  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false },
    ],
  },
  {
    question: "What is the chemical symbol for gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ],
  },
];

//QUIZ STATE VARS


