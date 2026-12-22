const questions = [
    {
        question: "لو أنا عايزة أكل كيك تايجر وانت عايز كيك شوكولاتة؟ ❤️",
        answers: [
            {
                text: "هنعمل كيك تايجر",
                correct: true
            },
            {
                text: "هنعمل كيك شوكولاتة",
                correct: false
            }
        ]
    },

    {
        question: "لو الدميري نايم في السرير اللي تحت والجو سقعه وعايزين نتكلم؟ ",
        answers: [
            {
                text: "هقوم في دقيقة",
                correct: true
            },
            {
                text: "هتنام",
                correct: false
            }
        ]
    },

    {
        question: "يوم نادي المهندسين كنت لابسة إيه؟ ❤️",
        answers: [
            {
                text: "شميز أبيض وطرحة زرقاء",
                correct: false
            },
            {
                text: "جاكت جينز وطرحة زرقاء",
                correct: true
            }
        ]
    }
];

let currentQuestion = 0;
let answers = [];
let score = 0;

const questionElement = document.getElementById("question");
const questionNumber = document.getElementById("questionNumber");
const answersContainer = document.querySelector(".answers");
const questionCard = document.querySelector(".question-card");
const resultCard = document.getElementById("resultCard");
const resultIcon = document.getElementById("resultIcon");
const resultTitle = document.getElementById("resultTitle");
const resultMessage = document.getElementById("resultMessage");
const quizNextBtn = document.getElementById("quizNextBtn");
const quizPrevBtn = document.getElementById("quizPrevBtn");
const finalCard = document.getElementById("finalCard");
const scoreElement = document.getElementById("score");


// عرض السؤال
function showQuestion() {

    const current = questions[currentQuestion];

    questionElement.textContent = current.question;

    questionNumber.textContent =
        `Question ${currentQuestion + 1} / ${questions.length}`;

    answersContainer.innerHTML = "";

    current.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.classList.add("answer");

        button.textContent = answer.text;

        // لو السؤال اتجاوب قبل كده
        if (answers[currentQuestion] !== undefined) {

            if (answers[currentQuestion].index === index) {
                button.classList.add("selected");
            }
        }

        button.addEventListener("click", function () {

            selectAnswer(answer.correct, index);

        });

        answersContainer.appendChild(button);

    });


    // زرار Previous
    if (currentQuestion === 0) {

        quizPrevBtn.disabled = true;

    } else {

        quizPrevBtn.disabled = false;

    }


    // زرار Next
    if (currentQuestion === questions.length - 1) {

        quizNextBtn.textContent = "Finish ❤️";

    } else {

        quizNextBtn.textContent = "Next ❤️";

    }

}


// اختيار الإجابة
function selectAnswer(correct, answerIndex) {

    answers[currentQuestion] = {

        index: answerIndex,
        correct: correct

    };

    calculateScore();

    // إخفاء السؤال
    questionCard.style.display = "none";

    // إظهار نتيجة الإجابة
    resultCard.style.display = "block";


    if (correct) {

        resultIcon.textContent = "🥰";

        resultTitle.textContent =
            "شطور برافو عليك ❤️";

        resultMessage.textContent =
            "إجابتك صح! 👏";

    } else {

        resultIcon.textContent = "😤";

        resultTitle.textContent =
            "ماشييي😠";

        resultMessage.textContent =
            "ازاي تختار الإجابة دي؟";

    }

}


// حساب النتيجة
function calculateScore() {

    score = 0;

    answers.forEach(answer => {

        if (answer && answer.correct) {

            score++;

        }

    });

}


// زرار Next
quizNextBtn.addEventListener("click", function () {

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        resultCard.style.display = "none";

        questionCard.style.display = "block";

        showQuestion();

    } else {

        resultCard.style.display = "none";

        questionCard.style.display = "none";

        showFinalResult();

    }

});


// زرار Previous
quizPrevBtn.addEventListener("click", function () {

    if (currentQuestion > 0) {

        currentQuestion--;

        resultCard.style.display = "none";

        finalCard.style.display = "none";

        questionCard.style.display = "block";

        showQuestion();

    }

});


// النتيجة النهائية
function showFinalResult() {

    calculateScore();

    finalCard.style.display = "block";

    scoreElement.textContent =
        `نتيجتك: ${score} / ${questions.length}`;

    const finalMessage =
        document.querySelector(".final-message");


    if (score === questions.length) {

        finalMessage.textContent =
            "برافوو عليك! كده أنت عارفني أكتر من نفسي 😂❤️";

    }

    else if (score >= questions.length / 2) {

        finalMessage.textContent =
            "مش وحش 😂❤️ بس محتاج تذاكرني أكتر!";

    }

    else {

        finalMessage.textContent =
            "ليلتك سودا رسمي 😂😤❤️";

    }

}


// تشغيل أول سؤال
showQuestion();