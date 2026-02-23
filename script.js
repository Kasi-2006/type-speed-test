const TEXT_LEVELS = {
    easy: "The sun is hot. The cat is small. I like to eat food. We play in the park. The dog runs fast. Blue is a nice color. Birds fly high in the air. Summer is fun for everyone. Fish swim in the deep blue sea. Apples are red and sweet to eat.",
    medium: "The quick brown fox jumps over the lazy dog. In the world of programming, precision and speed are essential qualities. Mastering the art of typing allows developers to translate thoughts into code with minimal friction. Every keystroke is a deliberate action, a symphony of movement across the keyboard. As you practice, your muscle memory develops, and the distance between mind and machine begins to vanish.",
    hard: "The juxtaposition of complex architectural structures and organic natural elements creates a uniquely compelling aesthetic paradigm. Synchronicity within asynchronous systems requires meticulous optimization of concurrency patterns to prevent catastrophic race conditions. Philosophical inquiries into the nature of consciousness often intersect with burgeoning developments in artificial intelligence and quantum computational theory. Cryptographic resilience depends upon the mathematical intractability of prime factorization and discrete logarithms."
};

const textDisplay = document.getElementById('text-display');
const typingInput = document.getElementById('typing-input');
const wpmDisplay = document.getElementById('wpm');
const accuracyDisplay = document.getElementById('accuracy');
const timerDisplay = document.getElementById('timer');
const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const resultsModal = document.getElementById('results-modal');
const closeModal = document.getElementById('close-modal');
const finalWpm = document.getElementById('final-wpm');
const finalAccuracy = document.getElementById('final-accuracy');
const configCard = document.querySelector('.test-config-card');
const typingContainer = document.getElementById('typing-container');
const timeSelect = document.getElementById('time-select');
const textSelect = document.getElementById('text-select');

const loginModal = document.getElementById('login-modal');
const loginOpenBtn = document.getElementById('login-open-btn');
const loginCloseBtn = document.getElementById('login-close-btn');
const loginForm = document.getElementById('login-form');
const darkModeInput = document.getElementById('dark-mode-input');
const usernameInput = document.getElementById('username');

let timeLeft = 60;
let totalTime = 60;
let timer = null;
let isStarted = false;
let charIndex = 0;
let mistakes = 0;
let currentUser = null;

function initTest() {
    textDisplay.innerHTML = "";
    const selectedLevel = textSelect.value;
    const selectedText = TEXT_LEVELS[selectedLevel];

    selectedText.split("").forEach(char => {
        const span = document.createElement('span');
        span.innerText = char;
        textDisplay.appendChild(span);
    });
    textDisplay.querySelectorAll('span')[0].classList.add('current');

    timeLeft = parseInt(timeSelect.value);
    totalTime = timeLeft;
    charIndex = 0;
    mistakes = 0;
    isStarted = false;
    clearInterval(timer);

    timerDisplay.innerText = timeLeft + "s";
    wpmDisplay.innerText = "0";
    accuracyDisplay.innerText = "100%";
    typingInput.value = "";
    resultsModal.classList.remove('active');

    configCard.style.display = 'none';
    typingContainer.classList.remove('hidden');

    typingInput.focus();
    // Auto focus when clicking anywhere
    document.addEventListener('keydown', () => typingInput.focus());
}

function startTimer() {
    if (timeLeft > 0) {
        timeLeft--;
        timerDisplay.innerText = timeLeft + "s";
        let wpm = Math.round(((charIndex - mistakes) / 5) / ((totalTime - timeLeft) / 60));
        wpmDisplay.innerText = wpm < 0 || !wpm || wpm === Infinity ? 0 : wpm;
    } else {
        endTest();
    }
}

function endTest() {
    clearInterval(timer);
    typingInput.disabled = true;
    finalWpm.innerText = wpmDisplay.innerText;
    finalAccuracy.innerText = accuracyDisplay.innerText;
    resultsModal.classList.add('active');
}

startBtn.addEventListener('click', initTest);

typingInput.addEventListener('input', () => {
    const characters = textDisplay.querySelectorAll('span');
    const typedChar = typingInput.value.split("")[charIndex];

    if (charIndex >= characters.length || timeLeft <= 0) return;

    if (!isStarted) {
        isStarted = true;
        timer = setInterval(startTimer, 1000);
    }

    if (typedChar == null) { // Backspace
        if (charIndex > 0) {
            charIndex--;
            if (characters[charIndex].classList.contains('incorrect')) {
                mistakes--;
            }
            characters[charIndex].classList.remove('correct', 'incorrect');
        }
    } else {
        if (characters[charIndex].innerText === typedChar) {
            characters[charIndex].classList.add('correct');
        } else {
            mistakes++;
            characters[charIndex].classList.add('incorrect');
        }
        charIndex++;
    }

    characters.forEach(span => span.classList.remove('current'));
    if (charIndex < characters.length) {
        characters[charIndex].classList.add('current');
    } else {
        endTest();
    }

    let acc = Math.round(((charIndex - mistakes) / charIndex) * 100);
    accuracyDisplay.innerText = (acc < 0 || !acc) ? "0%" : acc + "%";
});

restartBtn.addEventListener('click', () => {
    typingInput.disabled = false;
    configCard.style.display = 'flex';
    typingContainer.classList.add('hidden');
    clearInterval(timer);
});

// Dark Mode Logic
darkModeInput.addEventListener('change', (e) => {
    if (e.target.checked) {
        document.body.setAttribute('data-theme', 'dark');
    } else {
        document.body.removeAttribute('data-theme');
    }
});

// Login Modal Logic
loginOpenBtn.addEventListener('click', () => {
    loginModal.classList.add('active');
});

loginCloseBtn.addEventListener('click', () => {
    loginModal.classList.remove('active');
});

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    currentUser = usernameInput.value;
    loginOpenBtn.innerText = "Hi, " + currentUser;
    loginModal.classList.remove('active');
    alert("Welcome, " + currentUser + "!");
});

closeModal.addEventListener('click', () => {
    typingInput.disabled = false;
    resultsModal.classList.remove('active');
    configCard.style.display = 'flex';
    typingContainer.classList.add('hidden');
});

// Auto-focus logic adjustment
document.addEventListener('click', (e) => {
    if (!typingContainer.classList.contains('hidden') &&
        !resultsModal.classList.contains('active') &&
        !loginModal.classList.contains('active')) {
        typingInput.focus();
    }
});
