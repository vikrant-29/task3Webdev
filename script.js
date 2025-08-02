
const quizData = [
    {
        question: "What is the correct syntax for referring to an external script called 'script.js'?",
        options: [
            "<script href='script.js'>",
            "<script name='script.js'>",
            "<script src='script.js'>",
            "<script file='script.js'>"
        ],
        answer: 2
    },
    {
        question: "How do you write 'Hello World' in an alert box?",
        options: [
            "msgBox('Hello World');",
            "alertBox('Hello World');",
            "msg('Hello World');",
            "alert('Hello World');"
        ],
        answer: 3
    },
    {
        question: "Which of the following is not a JavaScript data type?",
        options: [
            "Number",
            "String",
            "Boolean",
            "Float"
        ],
        answer: 3
    },
    {
        question: "What is the correct way to write a JavaScript array?",
        options: [
            "var colors = (1:'red', 2:'green', 3:'blue')",
            "var colors = ['red', 'green', 'blue']",
            "var colors = 'red', 'green', 'blue'",
            "var colors = 1 = ('red'), 2 = ('green'), 3 = ('blue')"
        ],
        answer: 1
    },
    {
        question: "Which operator is used to assign a value to a variable?",
        options: [
            "x",
            "*",
            "=",
            "-"
        ],
        answer: 2
    }
];

const questionElement = document.getElementById('question');
const optionsElement = document.getElementById('options');
const nextButton = document.getElementById('next-btn');
const submitButton = document.getElementById('submit-btn');
const resultsElement = document.getElementById('results');
const scoreElement = document.getElementById('score');
const feedbackElement = document.getElementById('feedback');
const progressElement = document.querySelector('.progress');

let currentQuestion = 0;
let score = 0;
let selectedOption = null;
let quizCompleted = false;

function loadQuestion() {
    const question = quizData[currentQuestion];
    questionElement.textContent = question.question;

    optionsElement.innerHTML = '';
    selectedOption = null;

    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.classList.add('option');
        optionElement.textContent = option;
        optionElement.dataset.index = index;
        optionElement.addEventListener('click', selectOption);
        optionsElement.appendChild(optionElement);
    });

    progressElement.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;

    if (currentQuestion === quizData.length - 1) {
        nextButton.style.display = 'none';
        submitButton.style.display = 'inline-block';
    } else {
        nextButton.style.display = 'inline-block';
        submitButton.style.display = 'none';
    }
}

function selectOption(e) {
    const selectedElement = e.target;
    const optionIndex = parseInt(selectedElement.dataset.index);

    // Remove selected class from all options
    document.querySelectorAll('.option').forEach(option => {
        option.classList.remove('selected');
    });

    // Add selected class to clicked option
    selectedElement.classList.add('selected');
    selectedOption = optionIndex;
}

function checkAnswer() {
    if (selectedOption === null) {
        alert('Please select an option');
        return false;
    }

    const question = quizData[currentQuestion];
    const options = document.querySelectorAll('.option');

    // Disable all options
    options.forEach(option => {
        option.style.cursor = 'default';
        option.removeEventListener('click', selectOption);
    });

    // Highlight correct answer
    options[question.answer].classList.add('correct');

    // If wrong answer, highlight user's selection as incorrect
    if (selectedOption !== question.answer) {
        options[selectedOption].classList.add('incorrect');
    } else {
        score++;
    }

    return true;
}

function showResults() {
    resultsElement.style.display = 'block';
    scoreElement.textContent = `Your score: ${score} out of ${quizData.length}`;

    const percentage = (score / quizData.length) * 100;
    if (percentage >= 80) {
        feedbackElement.textContent = 'Excellent work! You know your JavaScript well.';
    } else if (percentage >= 60) {
        feedbackElement.textContent = 'Good job! You have a decent understanding of JavaScript.';
    } else if (percentage >= 40) {
        feedbackElement.textContent = 'Not bad! Consider reviewing some JavaScript basics.';
    } else {
        feedbackElement.textContent = 'Keep practicing! JavaScript takes time to master.';
    }

    quizCompleted = true;
}

nextButton.addEventListener('click', () => {
    if (!checkAnswer()) return;

    currentQuestion++;
    loadQuestion();
});

submitButton.addEventListener('click', () => {
    if (!checkAnswer()) return;
    showResults();
});

// Load the first question
loadQuestion();
