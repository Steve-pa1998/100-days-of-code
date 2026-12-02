// Preguntas del quiz
const questions = [
    {
        question: "What does HTML stand for?",
        answers: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Hyper Transfer Markup Language",
            "Home Tool Markup Language"
        ],
        correct: 0
    },
    {
        question: "What does CSS stand for?",
        answers: [
            "Creative Style Sheets",
            "Cascading Style Sheets",
            "Computer Style Sheets",
            "Colorful Style Sheets"
        ],
        correct: 1
    },
    {
        question: "What does JS stand for?",
        answers: [
            "Java Scripting",
            "JavaScript Standard",
            "JavaScript",
            "Java Script"
        ],
        correct: 2
    },
    {
        question: "Which company developed JavaScript?",
        answers: [
            "Microsoft",
            "Google",
            "Netscape",
            "Apple"
        ],
        correct: 2
    },
    {
        question: "What year was JavaScript created?",
        answers: [
            "1990",
            "1995",
            "2000",
            "2005"
        ],
        correct: 1
    }
];

// Variables
let currentQuestion = 0;
let score = 0;

// Elementos del DOM
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");

const questionText = document.getElementById("question-text");
const currentQuestionSpan = document.getElementById("current-question");
const questionsLengthSpan = document.getElementById("questions-length");
const scoreSpan = document.getElementById("score");
const answersContainer = document.getElementById("answers-container");
const progress = document.getElementById("progress");

const finalScore = document.getElementById("final-score");
const maximumScore = document.getElementById("maximum-score");
const resultMessage = document.getElementById("result-message");

// Configurar
questionsLengthSpan.textContent = questions.length;
maximumScore.textContent = questions.length;

// Iniciar quiz
startBtn.addEventListener("click", () => {
    startScreen.classList.remove("active");
    quizScreen.classList.add("active");
    currentQuestion = 0;
    score = 0;
    showQuestion();
});

// Mostrar pregunta
function showQuestion() {
    const q = questions[currentQuestion];
    questionText.textContent = q.question;
    currentQuestionSpan.textContent = currentQuestion + 1;
    scoreSpan.textContent = score;

    // Actualizar progreso
    progress.style.width = (currentQuestion / questions.length) * 100 + "%";

    // Limpiar y crear botones
    answersContainer.innerHTML = "";

    q.answers.forEach((answer, index) => {
        const btn = document.createElement("button");
        btn.classList.add("answer-btn");
        btn.textContent = answer;
        btn.addEventListener("click", () => selectAnswer(index, btn));
        answersContainer.appendChild(btn);
    });
}

// Seleccionar respuesta
function selectAnswer(index, btn) {
    const q = questions[currentQuestion];
    const allBtns = answersContainer.querySelectorAll(".answer-btn");

    // Deshabilitar todos
    allBtns.forEach((b) => (b.disabled = true));

    // Marcar correcta o incorrecta
    if (index === q.correct) {
        btn.classList.add("correct");
        score++;
    } else {
        btn.classList.add("incorrect");
        allBtns[q.correct].classList.add("correct");
    }

    // Siguiente pregunta o resultado
    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < questions.length) {
            showQuestion();
        } else {
            showResults();
        }
    }, 1000);
}

// Mostrar resultados
function showResults() {
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");

    finalScore.textContent = score;
    progress.style.width = "100%";

    // Mensaje según puntaje
    if (score === questions.length) {
        resultMessage.textContent = "Perfect! You're a genius! 🎉";
    } else if (score >= questions.length * 0.7) {
        resultMessage.textContent = "Great job! You're doing well! 👏";
    } else if (score >= questions.length * 0.4) {
        resultMessage.textContent = "Not bad, but keep practicing! 💪";
    } else {
        resultMessage.textContent = "Keep studying, you'll get better! 📚";
    }
}

// Reiniciar
restartBtn.addEventListener("click", () => {
    resultScreen.classList.remove("active");
    startScreen.classList.add("active");
    progress.style.width = "0%";
});   
