const flashcards = [
    {
        question: "What is Supervised Learning?",
        answer: "A type of machine learning where the model learns from labeled training data to map inputs to outputs."
    },
    {
        question: "What is Unsupervised Learning?",
        answer: "Learning where the model finds hidden patterns or intrinsic structures in input data without labeled responses."
    },
    {
        question: "What is Reinforcement Learning?",
        answer: "A learning method where an agent learns to make decisions by performing actions and receiving rewards or penalties."
    },
    {
        question: "What is Overfitting?",
        answer: "When a model learns the training data too well, including noise and outliers, leading to poor performance on new data."
    },
    {
        question: "What is Underfitting?",
        answer: "When a model is too simple to capture the underlying structure of the data, performing poorly on both training and test data."
    },
    {
        question: "What is a Neural Network?",
        answer: "A series of algorithms that endeavor to recognize underlying relationships in a set of data through a process that mimics the human brain."
    },
    {
        question: "What is Gradient Descent?",
        answer: "An optimization algorithm used to minimize a loss function by iteratively moving in the direction of steepest descent."
    },
    {
        question: "What is the Bias-Variance Tradeoff?",
        answer: "The balance between two sources of error: Bias (error from erroneous assumptions) and Variance (sensitivity to small fluctuations in the training set)."
    }
];

let currentCardIndex = 0;
let score = 0;
let isFlipped = false;
const knownCards = new Set();

// DOM Elements
const cardElement = document.getElementById('flashcard');
const cardScene = document.querySelector('.card-scene');
const questionText = document.getElementById('question-text');
const answerText = document.getElementById('answer-text');
const cardCounter = document.getElementById('card-counter');
const scoreElement = document.getElementById('score');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const flipBtn = document.getElementById('flip-btn');
const knownBtn = document.getElementById('known-btn');
const unknownBtn = document.getElementById('unknown-btn');
const knowledgeControls = document.querySelector('.knowledge-controls');
const controls = document.querySelector('.controls');

// Summary Elements
const summaryView = document.getElementById('summary-view');
const finalScoreValue = document.getElementById('final-score-value');
const totalCardsElement = document.getElementById('total-cards');
const feedbackText = document.getElementById('feedback-text');
const restartBtn = document.getElementById('restart-btn');

// Initialize
function init() {
    totalCardsElement.textContent = flashcards.length;
    restartQuiz();
    addEventListeners();
}

function restartQuiz() {
    currentCardIndex = 0;
    score = 0;
    knownCards.clear();
    isFlipped = false;

    // Reset UI
    summaryView.classList.add('hidden');
    cardScene.classList.remove('hidden');
    controls.classList.remove('hidden');

    updateScore();
    updateCard();
}

function showSummary() {
    cardScene.classList.add('hidden');
    controls.classList.add('hidden');
    summaryView.classList.remove('hidden');

    finalScoreValue.textContent = score;

    const percentage = (score / flashcards.length) * 100;
    if (percentage === 100) {
        feedbackText.textContent = "Perfect Score! You're a pro! 🏆";
    } else if (percentage >= 70) {
        feedbackText.textContent = "Great job! You know your stuff! 🌟";
    } else if (percentage >= 50) {
        feedbackText.textContent = "Good effort! Keep practicing! 📚";
    } else {
        feedbackText.textContent = "Keep learning! You'll get there! 💪";
    }
}

function updateCard() {
    const card = flashcards[currentCardIndex];

    // Reset state
    isFlipped = false;
    cardElement.classList.remove('is-flipped');
    knowledgeControls.classList.remove('visible');

    // Update content with a small delay for smooth transition if needed, 
    // but immediate is fine for this simple app.
    // We update text after the card flips back if it was flipped, but here we just reset.
    setTimeout(() => {
        questionText.textContent = card.question;
        answerText.textContent = card.answer;
    }, 200);

    // Update counter
    cardCounter.textContent = `Card ${currentCardIndex + 1} of ${flashcards.length}`;

    // Update button states
    prevBtn.disabled = currentCardIndex === 0;
    prevBtn.style.opacity = currentCardIndex === 0 ? '0.5' : '1';

    // Change Next button to Finish on last card
    if (currentCardIndex === flashcards.length - 1) {
        nextBtn.innerHTML = `
            Finish
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        `;
    } else {
        nextBtn.innerHTML = `
            Next
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>
        `;
    }
}

function flipCard() {
    isFlipped = !isFlipped;
    cardElement.classList.toggle('is-flipped');

    if (isFlipped) {
        knowledgeControls.classList.add('visible');
    } else {
        knowledgeControls.classList.remove('visible');
    }
}

function nextCard() {
    if (currentCardIndex < flashcards.length - 1) {
        currentCardIndex++;
        updateCard();
    } else {
        showSummary();
    }
}

function prevCard() {
    if (currentCardIndex > 0) {
        currentCardIndex--;
        updateCard();
    }
}

function markKnown() {
    if (!knownCards.has(currentCardIndex)) {
        knownCards.add(currentCardIndex);
        score++;
        updateScore();
    }
    // Optional: Auto-advance
    nextCard();
}

function markUnknown() {
    if (knownCards.has(currentCardIndex)) {
        knownCards.delete(currentCardIndex);
        score--;
        updateScore();
    }
    nextCard();
}

function updateScore() {
    scoreElement.textContent = score;
}

function addEventListeners() {
    // Card click to flip
    cardElement.addEventListener('click', flipCard);

    // Button clicks
    flipBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent triggering card click
        flipCard();
    });

    prevBtn.addEventListener('click', prevCard);
    nextBtn.addEventListener('click', nextCard);

    knownBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        markKnown();
    });

    unknownBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        markUnknown();
    });

    restartBtn.addEventListener('click', restartQuiz);

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (summaryView.classList.contains('hidden')) {
            if (e.key === 'ArrowRight') nextCard();
            if (e.key === 'ArrowLeft') prevCard();
            if (e.key === ' ' || e.key === 'Enter') flipCard();
        }
    });
}

// Run init
init();
