const questions=[
    {
        question:"Who is the first president of Kenya?",
        answers:[
            {text:"Daniel Arap Moi", correct: false},
            {text:"Githure Kindiki", correct: false},
            {text:"Jomo Kenyatta", correct: true},
            {text:"Mwai Kibaki", correct: false},
        ]
    },
     {
        question:"What is the name of the smallest particle in physics?",
        answers:[
            {text:"Atom", correct: false},
            {text:"Quark", correct: true},
            {text:"Molecule", correct: false},
            {text:"neutron", correct: false},
        ]
    },
    {
        question:"What is The biggest Planet in our solar system",
        answers:[
            {text:"Titan", correct: false},
            {text:"Mercury", correct: false},
            {text:"Neptune", correct: false},
            {text:"Jupiter", correct: true},
        ]
    },
    {
        question:"How many Maxwell's laws of ELectromagnetics are ther?",
        answers:[
            {text:"4", correct: true},
            {text:"5", correct: false},
            {text:"2", correct: false},
            {text:"1", correct: false},
        ]
    },
];
const questionElement= document.getElementById("question");
const answerButtons= document.querySelector(".answer_buttons");
const nextButton= document.getElementById("next_button");

let currentQuestionIndex=0;
let score=0;

function startQuiz(){
    currentQuestionIndex=0;
    score=0;
    nextButton.innerHTML="Next";
    nextButton.style.display = "none";
    showQuestion();
}

function showQuestion(){
    resetState();
    let currentQuestion=questions[currentQuestionIndex];
    let questionNumber=currentQuestionIndex + 1;
    questionElement.innerHTML=questionNumber + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button=document.createElement("button");
        button.innerHTML=answer.text;
        button.classList.add("btn");
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
        answerButtons.appendChild(button);
    });
}

function resetState(){
    nextButton.style.display = "none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){
    const selectedButton = e.target;
    const correct = selectedButton.dataset.correct === "true";
    if(correct){
        selectedButton.classList.add("correct");
        score++;
    } else {
        selectedButton.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "inline-block";
}

nextButton.addEventListener("click", () => {
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    } else {
        showScore();
    }
});

function showScore(){
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Restart";
    nextButton.style.display = "inline-block";
    nextButton.onclick = () => {
        startQuiz();
        nextButton.onclick = null;
    };
}

startQuiz();
