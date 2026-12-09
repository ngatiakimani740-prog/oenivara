// OENIVARA — WEBSITE INTERACTIONS

// 1. Welcome message in the browser console
console.log("Welcome to Oenivara! Discover Wine. Understand Wine. Enjoy Wine.");
// Shuffle answer positions without changing the correct answer.
function shuffleAnswers(answers) {
    const shuffled = [...answers];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}


// 2. Select the Wine School button
const exploreButton = document.querySelector(".hero-button");

// 3. Add an interaction when the button is clicked
exploreButton.addEventListener("click", function () {
    console.log("Welcome to the Oenivara Wine School!");
});

// 4. Display a message when the website loads
document.addEventListener("DOMContentLoaded", function () {
    console.log("Oenivara website loaded successfully.");
});
// OENIVARA WINE SCHOOL QUIZ

const quizQuestions = [
    {
        question: "What is wine primarily made from?",
        answers: ["Apples", "Grapes", "Oranges", "Pineapples"],
        correct: "Grapes"
    },
    {
        question: "Which microorganism converts grape sugar into alcohol?",
        answers: ["Bacteria", "Mould", "Yeast", "Algae"],
        correct: "Yeast"
    },
    {
        question: "What gives most red wines their colour?",
        answers: ["Oak barrels", "Grape skins", "Added sugar", "Water"],
        correct: "Grape skins"
    },
    {
        question: "What does acidity contribute to wine?",
        answers: ["Freshness", "Colour", "Alcohol", "Sweetness"],
        correct: "Freshness"
    },
    {
        question: "Which wine contains bubbles?",
        answers: ["Still wine", "Sparkling wine", "Fortified wine", "Dessert wine"],
        correct: "Sparkling wine"
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

function loadQuestion() {
    answered = false;

    const question = quizQuestions[currentQuestion];

    document.getElementById("question-number").textContent =
        `Question ${currentQuestion + 1} of ${quizQuestions.length}`;

    document.getElementById("question-text").textContent =
        question.question;

    document.getElementById("quiz-feedback").textContent = "";

    document.getElementById("next-question").disabled = true;

    const options = document.getElementById("answer-options");
    options.innerHTML = "";

    shuffleAnswers(question.answers).forEach(answer => {
        const button = document.createElement("button");

        button.textContent = answer;
        button.type = "button";
        button.className = "answer-option";

        button.addEventListener("click", () => checkAnswer(answer));

        options.appendChild(button);
    });
}

function checkAnswer(selectedAnswer) {
    if (answered) return;

    answered = true;

    const question = quizQuestions[currentQuestion];
    const feedback = document.getElementById("quiz-feedback");
    const buttons = document.querySelectorAll("#answer-options .answer-option");

    buttons.forEach(button => {
        button.disabled = true;

        if (button.textContent === question.correct) {
            button.classList.add("correct-answer");
        }

        if (button.textContent === selectedAnswer &&
            selectedAnswer !== question.correct) {
            button.classList.add("wrong-answer");
        }
    });

    if (selectedAnswer === question.correct) {
        score++;
        feedback.textContent = "Correct! Excellent work.";
    } else {
        feedback.textContent =
            `Not quite! The correct answer is ${question.correct}.`;
    }

    document.getElementById("next-question").disabled = false;
}

document.getElementById("next-question").addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < quizQuestions.length) {
        loadQuestion();
    } else {
        document.getElementById("quiz-content").style.display = "none";
        document.getElementById("quiz-result").style.display = "block";

        document.getElementById("final-score").textContent =
            `You scored ${score} out of ${quizQuestions.length}!`;
    }
});

document.getElementById("retry-quiz").addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;

    document.getElementById("quiz-content").style.display = "block";
    document.getElementById("quiz-result").style.display = "none";

    loadQuestion();
});

loadQuestion();
// GRAPE VARIETIES QUIZ
function startGrapeQuiz() {
    const quiz = document.querySelector('[data-lesson-quiz="grapes"]');

    if (!quiz) return;

    const questions = [
        {
            question: "Which of these is a red grape variety?",
            answers: ["Chardonnay", "Cabernet Sauvignon", "Riesling", "Pinot Grigio"],
            correct: "Cabernet Sauvignon"
        },
        {
            question: "Which grape can make both crisp and rich styles of wine?",
            answers: ["Chardonnay", "Merlot", "Syrah", "Cabernet Sauvignon"],
            correct: "Chardonnay"
        },
        {
            question: "Which red grape often makes lighter-bodied wines?",
            answers: ["Cabernet Sauvignon", "Syrah", "Pinot Noir", "Merlot"],
            correct: "Pinot Noir"
        },
        {
            question: "Riesling wines can be…",
            answers: ["Only sweet", "Only dry", "Dry or sweet", "Always sparkling"],
            correct: "Dry or sweet"
        }
    ];

    const number = quiz.querySelector(".question-number");
    const questionText = quiz.querySelector(".question-text");
    const options = quiz.querySelector(".answer-options");
    const feedback = quiz.querySelector(".quiz-feedback");
    const nextButton = quiz.querySelector(".next-question");
    const content = quiz.querySelector(".quiz-content");
    const result = quiz.querySelector(".quiz-result");
    const scoreText = quiz.querySelector(".final-score");
    const retryButton = quiz.querySelector(".retry-quiz");

    let current = 0;
    let score = 0;
    let answered = false;

    function showQuestion() {
        answered = false;
        number.textContent = `Question ${current + 1} of ${questions.length}`;
        questionText.textContent = questions[current].question;
        feedback.textContent = "";
        nextButton.disabled = true;
        options.innerHTML = "";

        shuffleAnswers(questions[current].answers).forEach(answer => {
            const button = document.createElement("button");
            button.textContent = answer;
            button.type = "button";
            button.className = "answer-option";
            button.addEventListener("click", () => chooseAnswer(answer));
            options.appendChild(button);
        });
    }

    function chooseAnswer(answer) {
        if (answered) return;
        answered = true;

        options.querySelectorAll(".answer-option").forEach(button => {
            button.disabled = true;

            if (button.textContent === questions[current].correct) {
                button.classList.add("correct-answer");
            } else if (button.textContent === answer) {
                button.classList.add("wrong-answer");
            }
        });

        if (answer === questions[current].correct) {
            score++;
            feedback.textContent = "Correct! Excellent work.";
        } else {
            feedback.textContent = `Not quite. The correct answer is ${questions[current].correct}.`;
        }

        nextButton.disabled = false;
    }

    nextButton.addEventListener("click", () => {
        current++;

        if (current < questions.length) {
            showQuestion();
        } else {
            content.style.display = "none";
            result.style.display = "block";
            scoreText.textContent = `You scored ${score} out of ${questions.length}!`;
        }
    });

    retryButton.addEventListener("click", () => {
        current = 0;
        score = 0;
        content.style.display = "block";
        result.style.display = "none";
        showQuestion();
    });

    showQuestion();
}

startGrapeQuiz();
// TYPES OF WINE QUIZ
function startTypesQuiz() {
    const quiz = document.querySelector('[data-lesson-quiz="types"]');

    if (!quiz) return;

    const questions = [
        {
            question: "Which type of wine contains bubbles?",
            answers: ["Red wine", "Rosé wine", "Sparkling wine", "White wine"],
            correct: "Sparkling wine"
        },
        {
            question: "Which type of wine is usually pink?",
            answers: ["Rosé wine", "Red wine", "White wine", "Sparkling wine"],
            correct: "Rosé wine"
        },
        {
            question: "What usually gives red wine its colour?",
            answers: ["Oak barrels", "Grape skins", "Added sugar", "Bubbles"],
            correct: "Grape skins"
        },
        {
            question: "Champagne is a kind of…",
            answers: ["Rosé wine", "Still wine", "Sparkling wine", "Red wine"],
            correct: "Sparkling wine"
        }
    ];

    const number = quiz.querySelector(".question-number");
    const questionText = quiz.querySelector(".question-text");
    const options = quiz.querySelector(".answer-options");
    const feedback = quiz.querySelector(".quiz-feedback");
    const nextButton = quiz.querySelector(".next-question");
    const content = quiz.querySelector(".quiz-content");
    const result = quiz.querySelector(".quiz-result");
    const scoreText = quiz.querySelector(".final-score");
    const retryButton = quiz.querySelector(".retry-quiz");

    let current = 0;
    let score = 0;
    let answered = false;

    function showQuestion() {
        answered = false;
        number.textContent = `Question ${current + 1} of ${questions.length}`;
        questionText.textContent = questions[current].question;
        feedback.textContent = "";
        nextButton.disabled = true;
        options.innerHTML = "";

        shuffleAnswers(questions[current].answers).forEach(answer => {
            const button = document.createElement("button");
            button.textContent = answer;
            button.type = "button";
            button.className = "answer-option";
            button.addEventListener("click", () => chooseAnswer(answer));
            options.appendChild(button);
        });
    }

    function chooseAnswer(answer) {
        if (answered) return;
        answered = true;

        options.querySelectorAll(".answer-option").forEach(button => {
            button.disabled = true;

            if (button.textContent === questions[current].correct) {
                button.classList.add("correct-answer");
            } else if (button.textContent === answer) {
                button.classList.add("wrong-answer");
            }
        });

        if (answer === questions[current].correct) {
            score++;
            feedback.textContent = "Correct! Excellent work.";
        } else {
            feedback.textContent = `Not quite. The correct answer is ${questions[current].correct}.`;
        }

        nextButton.disabled = false;
    }

    nextButton.addEventListener("click", () => {
        current++;

        if (current < questions.length) {
            showQuestion();
        } else {
            content.style.display = "none";
            result.style.display = "block";
            scoreText.textContent = `You scored ${score} out of ${questions.length}!`;
        }
    });

    retryButton.addEventListener("click", () => {
        current = 0;
        score = 0;
        content.style.display = "block";
        result.style.display = "none";
        showQuestion();
    });

    showQuestion();
}

startTypesQuiz();
// WINE TASTING QUIZ
function startTastingQuiz() {
    const quiz = document.querySelector('[data-lesson-quiz="tasting"]');

    if (!quiz) return;

    const questions = [
        {
            question: "What is the first step when tasting wine?",
            answers: ["Taste", "Look", "Swallow", "Add water"],
            correct: "Look"
        },
        {
            question: "What can you notice by smelling the wine?",
            answers: ["Its aromas", "Its price", "Its age exactly", "Its grape colour"],
            correct: "Its aromas"
        },
        {
            question: "When tasting, what should you do?",
            answers: ["Take a small sip", "Drink it quickly", "Add sugar", "Hold your nose"],
            correct: "Take a small sip"
        },
        {
            question: "Which statement about personal taste is true?",
            answers: [
                "There are no wrong personal preferences",
                "Everyone must like the same wine",
                "Only experts can enjoy wine",
                "Sweet wine is always better"
            ],
            correct: "There are no wrong personal preferences"
        }
    ];

    const number = quiz.querySelector(".question-number");
    const questionText = quiz.querySelector(".question-text");
    const options = quiz.querySelector(".answer-options");
    const feedback = quiz.querySelector(".quiz-feedback");
    const nextButton = quiz.querySelector(".next-question");
    const content = quiz.querySelector(".quiz-content");
    const result = quiz.querySelector(".quiz-result");
    const scoreText = quiz.querySelector(".final-score");
    const retryButton = quiz.querySelector(".retry-quiz");

    let current = 0;
    let score = 0;
    let answered = false;

    function showQuestion() {
        answered = false;
        number.textContent = `Question ${current + 1} of ${questions.length}`;
        questionText.textContent = questions[current].question;
        feedback.textContent = "";
        nextButton.disabled = true;
        options.innerHTML = "";

        shuffleAnswers(questions[current].answers).forEach(answer => {
            const button = document.createElement("button");
            button.textContent = answer;
            button.type = "button";
            button.className = "answer-option";
            button.addEventListener("click", () => chooseAnswer(answer));
            options.appendChild(button);
        });
    }

    function chooseAnswer(answer) {
        if (answered) return;
        answered = true;

        options.querySelectorAll(".answer-option").forEach(button => {
            button.disabled = true;

            if (button.textContent === questions[current].correct) {
                button.classList.add("correct-answer");
            } else if (button.textContent === answer) {
                button.classList.add("wrong-answer");
            }
        });

        if (answer === questions[current].correct) {
            score++;
            feedback.textContent = "Correct! Excellent work.";
        } else {
            feedback.textContent = `Not quite. The correct answer is ${questions[current].correct}.`;
        }

        nextButton.disabled = false;
    }

    nextButton.addEventListener("click", () => {
        current++;

        if (current < questions.length) {
            showQuestion();
        } else {
            content.style.display = "none";
            result.style.display = "block";
            scoreText.textContent = `You scored ${score} out of ${questions.length}!`;
        }
    });

    retryButton.addEventListener("click", () => {
        current = 0;
        score = 0;
        content.style.display = "block";
        result.style.display = "none";
        showQuestion();
    });

    showQuestion();
}

startTastingQuiz();

// LESSON QUIZZES: FOOD PAIRINGS AND WINE REGIONS
function startCourseQuiz(lesson, questions) {
    const quiz = document.querySelector(`[data-lesson-quiz="${lesson}"]`);

    if (!quiz) return;

    const number = quiz.querySelector(".question-number");
    const questionText = quiz.querySelector(".question-text");
    const options = quiz.querySelector(".answer-options");
    const feedback = quiz.querySelector(".quiz-feedback");
    const nextButton = quiz.querySelector(".next-question");
    const content = quiz.querySelector(".quiz-content");
    const result = quiz.querySelector(".quiz-result");
    const scoreText = quiz.querySelector(".final-score");
    const retryButton = quiz.querySelector(".retry-quiz");

    let current = 0;
    let score = 0;
    let answered = false;

    function showQuestion() {
        answered = false;
        number.textContent = `Question ${current + 1} of ${questions.length}`;
        questionText.textContent = questions[current].question;
        feedback.textContent = "";
        nextButton.disabled = true;
        options.innerHTML = "";

        shuffleAnswers(questions[current].answers).forEach(answer => {
            const button = document.createElement("button");
            button.textContent = answer;
            button.type = "button";
            button.className = "answer-option";
            button.addEventListener("click", () => chooseAnswer(answer));
            options.appendChild(button);
        });
    }

    function chooseAnswer(answer) {
        if (answered) return;
        answered = true;

        options.querySelectorAll(".answer-option").forEach(button => {
            button.disabled = true;

            if (button.textContent === questions[current].correct) {
                button.classList.add("correct-answer");
            } else if (button.textContent === answer) {
                button.classList.add("wrong-answer");
            }
        });

        if (answer === questions[current].correct) {
            score++;
            feedback.textContent = "Correct! Excellent work.";
        } else {
            feedback.textContent =
                `Not quite. The correct answer is ${questions[current].correct}.`;
        }

        nextButton.disabled = false;
    }

    nextButton.addEventListener("click", () => {
        current++;

        if (current < questions.length) {
            showQuestion();
        } else {
            content.style.display = "none";
            result.style.display = "block";
            scoreText.textContent = `You scored ${score} out of ${questions.length}!`;
        }
    });

    retryButton.addEventListener("click", () => {
        current = 0;
        score = 0;
        content.style.display = "block";
        result.style.display = "none";
        showQuestion();
    });

    showQuestion();
}

const foodPairingQuestions = [
    {
        question: "What is a useful first step when pairing food and wine?",
        answers: [
            "Match the wine's weight with the food's richness",
            "Always choose the most expensive wine",
            "Serve red wine with every meat dish",
            "Choose a wine with the same colour as the food"
        ],
        correct: "Match the wine's weight with the food's richness"
    },
    {
        question: "What can a wine with refreshing acidity do with rich food?",
        answers: [
            "Refresh the palate",
            "Make the food sweeter",
            "Remove the wine's aroma",
            "Make the dish less salty"
        ],
        correct: "Refresh the palate"
    },
    {
        question: "How sweet should a wine be with dessert?",
        answers: [
            "At least as sweet as the dessert",
            "Always completely dry",
            "Less sweet than the dessert",
            "Sweetness does not matter"
        ],
        correct: "At least as sweet as the dessert"
    },
    {
        question: "What can be a good starting choice with spicy food?",
        answers: [
            "A fruity wine with a little sweetness",
            "A very tannic wine with high alcohol",
            "The driest wine available",
            "A wine with no fruit flavours"
        ],
        correct: "A fruity wine with a little sweetness"
    },
    {
        question: "Which is a possible pairing to try with nyama choma?",
        answers: [
            "Medium-bodied Syrah or Grenache",
            "Very sweet sparkling wine",
            "A delicate, very light white wine",
            "Fortified wine with high alcohol"
        ],
        correct: "Medium-bodied Syrah or Grenache"
    }
];

const wineRegionQuestions = [
    {
        question: "What is a wine region?",
        answers: [
            "A place where grapes are grown and wine is made",
            "A type of wine glass",
            "A method for opening a bottle",
            "A grape variety"
        ],
        correct: "A place where grapes are grown and wine is made"
    },
    {
        question: "What can help shape the style of wines from a region?",
        answers: [
            "Climate, landscape and local winemaking",
            "Only the bottle shape",
            "Only the wine label colour",
            "The distance to the nearest city"
        ],
        correct: "Climate, landscape and local winemaking"
    },
    {
        question: "Which grape is Mendoza, Argentina especially known for?",
        answers: ["Malbec", "Riesling", "Pinot Grigio", "Chenin Blanc"],
        correct: "Malbec"
    },
    {
        question: "Which region is famous for Sauvignon Blanc?",
        answers: [
            "Marlborough, New Zealand",
            "Mendoza, Argentina",
            "Bordeaux, France",
            "Stellenbosch, South Africa"
        ],
        correct: "Marlborough, New Zealand"
    },
    {
        question: "Bordeaux red wines are often blended from which grapes?",
        answers: [
            "Cabernet Sauvignon and Merlot",
            "Riesling and Chardonnay",
            "Malbec and Pinot Noir",
            "Sauvignon Blanc and Chenin Blanc"
        ],
        correct: "Cabernet Sauvignon and Merlot"
    }
];

startCourseQuiz("pairings", foodPairingQuestions);
startCourseQuiz("regions", wineRegionQuestions);

const wineServiceQuestions = [
    {
        question: "What is a good place to store wine for the long term?",
        answers: [
            "A cool, dark place with a steady temperature",
            "A sunny windowsill",
            "Beside a hot oven",
            "A place with frequent temperature changes"
        ],
        correct: "A cool, dark place with a steady temperature"
    },
    {
        question: "How should a cork-closed bottle be stored for a long time?",
        answers: [
            "On its side",
            "Upside down",
            "Beside a heater",
            "In direct sunlight"
        ],
        correct: "On its side"
    },
    {
        question: "Which is a useful serving temperature guide for fuller-bodied red wines?",
        answers: ["15–18 °C", "0–2 °C", "25–28 °C", "35–38 °C"],
        correct: "15–18 °C"
    },
    {
        question: "What is a safe way to open sparkling wine?",
        answers: [
            "Point it away from people, hold the cork and turn the bottle slowly",
            "Shake the bottle before opening",
            "Point the cork toward the ceiling and release it quickly",
            "Pull the cork out as fast as possible"
        ],
        correct: "Point it away from people, hold the cork and turn the bottle slowly"
    },
    {
        question: "What should you do with a partly used bottle of wine?",
        answers: [
            "Close it and keep it in the refrigerator",
            "Leave it open in a warm room",
            "Pour it into a wide bowl",
            "Store it next to direct sunlight"
        ],
        correct: "Close it and keep it in the refrigerator"
    }
];

const wineLabelQuestions = [
    {
        question: "What does the vintage year on a wine label usually tell you?",
        answers: [
            "The year the grapes were harvested",
            "The year the bottle was designed",
            "The number of years the wine must be stored",
            "The year the winery was founded"
        ],
        correct: "The year the grapes were harvested"
    },
    {
        question: "What may a wine label name if it does not show the grape variety?",
        answers: [
            "The region or place the wine comes from",
            "The name of the shop that sold it",
            "The shape of the glass to use",
            "The meal it must be served with"
        ],
        correct: "The region or place the wine comes from"
    },
    {
        question: "What does ABV stand for on a wine label?",
        answers: [
            "Alcohol by volume",
            "A bottle's vintage",
            "A grape variety",
            "A wine region"
        ],
        correct: "Alcohol by volume"
    },
    {
        question: "Does a beautiful label guarantee that you will enjoy the wine?",
        answers: [
            "No; use the wine details and your own preferences",
            "Yes; design always shows taste quality",
            "Yes; the label colour tells you the flavour",
            "No; all labels show exactly the same information"
        ],
        correct: "No; use the wine details and your own preferences"
    },
    {
        question: "What is a sensible way to choose a bottle?",
        answers: [
            "Consider your taste, budget and occasion, then compare label clues",
            "Always choose the bottle with the highest price",
            "Choose only by bottle shape",
            "Ignore the grape, region and style"
        ],
        correct: "Consider your taste, budget and occasion, then compare label clues"
    }
];

startCourseQuiz("service", wineServiceQuestions);
startCourseQuiz("labels", wineLabelQuestions);

