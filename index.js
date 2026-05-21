const questions = [
    {
        question: "In a social gathering, you usually...",
        options: [
            { text: "Are the center of attention", animals: { leon: 3, aguila: 2, delfin: 1, buho: 0, tortuga: 0 } },
            { text: "Observe from a distance", animals: { buho: 3, tortuga: 2, aguila: 1, delfin: 0, leon: 0 } },
            { text: "Interact warmly with others", animals: { delfin: 3, leon: 1, buho: 0, aguila: 0, tortuga: 0 } },
            { text: "Focus on goals and ideas", animals: { aguila: 3, buho: 2, delfin: 0, leon: 0, tortuga: 0 } }
        ]
    },
    {
        question: "When facing a challenge, you prefer to...",
        options: [
            { text: "Confront it directly with confidence", animals: { leon: 3, aguila: 2, delfin: 1, buho: 0, tortuga: 0 } },
            { text: "Analyze all possibilities first", animals: { buho: 3, aguila: 2, tortuga: 1, delfin: 0, leon: 0 } },
            { text: "Look for support from others", animals: { delfin: 3, tortuga: 1, leon: 0, buho: 0, aguila: 0 } },
            { text: "Work alone until it is solved", animals: { tortuga: 3, aguila: 2, buho: 1, delfin: 0, leon: 0 } }
        ]
    },
    {
        question: "Your ideal environment is...",
        options: [
            { text: "Dynamic and full of action", animals: { delfin: 3, leon: 2, aguila: 1, buho: 0, tortuga: 0 } },
            { text: "Quiet and predictable", animals: { tortuga: 3, buho: 2, delfin: 0, leon: 0, aguila: 0 } },
            { text: "Stimulating and innovative", animals: { aguila: 3, buho: 1, leon: 0, delfin: 1, tortuga: 0 } },
            { text: "Comfortable and cozy", animals: { delfin: 2, tortuga: 2, buho: 1, leon: 0, aguila: 0 } }
        ]
    },
    {
        question: "When you make a mistake, you tend to...",
        options: [
            { text: "Quickly look for ways to improve it", animals: { aguila: 3, buho: 2, leon: 1, delfin: 0, tortuga: 0 } },
            { text: "Reflect deeply upon it", animals: { buho: 3, tortuga: 2, aguila: 1, delfin: 0, leon: 0 } },
            { text: "Ask others for their opinions", animals: { delfin: 3, tortuga: 1, leon: 0, buho: 0, aguila: 0 } },
            { text: "Move forward with confidence", animals: { leon: 3, aguila: 1, delfin: 1, buho: 0, tortuga: 0 } }
        ]
    },
    {
        question: "Your way of working is mainly...",
        options: [
            { text: "Flexible and improvised", animals: { delfin: 3, leon: 1, aguila: 1, buho: 0, tortuga: 0 } },
            { text: "Systematic and structured", animals: { tortuga: 3, buho: 2, aguila: 1, delfin: 0, leon: 0 } },
            { text: "Results-oriented", animals: { leon: 3, aguila: 2, tortuga: 0, delfin: 0, buho: 0 } },
            { text: "Detailed and careful", animals: { buho: 3, tortuga: 2, aguila: 1, delfin: 0, leon: 0 } }
        ]
    },
    {
        question: "Regarding emotions...",
        options: [
            { text: "You express them openly", animals: { delfin: 3, leon: 1, buho: 0, tortuga: 0, aguila: 0 } },
            { text: "You prefer to keep them to yourself", animals: { tortuga: 3, buho: 2, aguila: 1, delfin: 0, leon: 0 } },
            { text: "You control them rationally", animals: { aguila: 3, buho: 1, leon: 0, delfin: 0, tortuga: 0 } },
            { text: "You vary depending on the situation", animals: { leon: 2, delfin: 2, aguila: 1, buho: 0, tortuga: 0 } }
        ]
    },
    {
        question: "Your relationship with authority is...",
        options: [
            { text: "You respect and follow the rules", animals: { tortuga: 3, buho: 2, delfin: 1, leon: 0, aguila: 0 } },
            { text: "You question and seek change", animals: { aguila: 3, leon: 2, buho: 1, delfin: 0, tortuga: 0 } },
            { text: "Collaborative and open", animals: { delfin: 3, tortuga: 1, leon: 0, buho: 0, aguila: 0 } },
            { text: "Independent, you prefer autonomy", animals: { leon: 3, aguila: 2, tortuga: 1, delfin: 0, buho: 0 } }
        ]
    },
    {
        question: "When something matters to you, you are...",
        options: [
            { text: "Persistent and determined", animals: { tortuga: 3, leon: 2, aguila: 1, buho: 0, delfin: 0 } },
            { text: "Intense and committed", animals: { leon: 3, aguila: 1, delfin: 1, tortuga: 0, buho: 0 } },
            { text: "Passionate and enthusiastic", animals: { delfin: 3, leon: 1, aguila: 1, tortuga: 0, buho: 0 } },
            { text: "Careful and meticulous", animals: { buho: 3, tortuga: 2, aguila: 1, delfin: 0, leon: 0 } }
        ]
    },
    {
        question: "Your greatest strength would be...",
        options: [
            { text: "Leadership and inspiration", animals: { leon: 3, aguila: 1, delfin: 1, buho: 0, tortuga: 0 } },
            { text: "Creativity and innovation", animals: { aguila: 3, delfin: 1, buho: 1, tortuga: 0, leon: 0 } },
            { text: "Empathy and understanding", animals: { delfin: 3, tortuga: 1, buho: 1, leon: 0, aguila: 0 } },
            { text: "Stability and reliability", animals: { tortuga: 3, buho: 2, delfin: 1, aguila: 0, leon: 0 } }
        ]
    },
    {
        question: "At the end of the day, you feel better if...",
        options: [
            { text: "You achieved your goals", animals: { leon: 3, aguila: 2, tortuga: 1, delfin: 0, buho: 0 } },
            { text: "You were with loved ones", animals: { delfin: 3, tortuga: 1, leon: 0, buho: 0, aguila: 0 } },
            { text: "You learned something new", animals: { aguila: 3, buho: 2, delfin: 0, tortuga: 0, leon: 0 } },
            { text: "Everything was in peace and order", animals: { tortuga: 3, buho: 1, delfin: 1, aguila: 0, leon: 0 } }
        ]
    }
];

const animals = {
    leon: {
        name: "Lion",
        emoji: "🦁",
        type: "Charismatic Leader",
        description: "Lions are natural leaders, confident and charismatic. They possess a powerful presence and are not afraid to make decisions. They are brave, passionate, and always seek to be at the center of the action. They have a generous heart and are loyal to those they love. Their greatest challenge is learning to listen more and not to be too dominant in certain situations."
    },
    aguila: {
        name: "Eagle",
        emoji: "🦅",
        type: "Visionary Strategist",
        description: "Eagles are strategic thinkers with a clear vision of the future. They are independent, intelligent, and always strive for excellence. They can see the big picture and make decisions based on deep analysis. They are innovative and not afraid to challenge the status quo. Their challenge is learning to be more flexible and to enjoy the present without always focusing on the next level."
    },
    delfin: {
        name: "Dolphin",
        emoji: "🐬",
        type: "Empathetic Communicator",
        description: "Dolphins are empathetic and social beings who excel in communication and emotional connection. They are cheerful, adaptable, and always seek harmony in their relationships. They have high emotional intelligence and are capable of understanding and supporting others. Their weakness might be getting too scattered or finding it difficult to make tough decisions."
    },
    buho: {
        name: "Owl",
        emoji: "🦉",
        type: "Wise & Reflective",
        description: "Owls are deep and wise thinkers who value knowledge and reflection. They are observant, analytical, and prefer to act with precision. They possess a great capacity for introspection and help others see different perspectives. They have patience and do not rush their decisions. Their challenge is to avoid being overly critical or falling into analysis paralysis."
    },
    tortuga: {
        name: "Turtle",
        emoji: "🐢",
        type: "Patient & Stable",
        description: "Turtles are patient, stable, and reliable beings. They value security, consistency, and measured steps. They are loyal, deeply rooted in their values, and a solid support for others. They possess a quiet strength that makes them trustworthy. Their challenge is to venture beyond their comfort zone and open up to new experiences."
    }
};

let currentQuestion = 0;
let scores = { leon: 0, aguila: 0, delfin: 0, buho: 0, tortuga: 0 };
let answers = [];

function displayQuestion() {
    const question = questions[currentQuestion];
    document.getElementById('questionNumber').textContent = `Question ${currentQuestion + 1} of 10`;
    document.getElementById('questionText').textContent = question.question;
    
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const isSelected = answers[currentQuestion] === index;
        const label = document.createElement('label');
        label.className = 'option-label';
        label.innerHTML = `
            <input type="radio" name="option" class="option-input" value="${index}" ${isSelected ? 'checked' : ''} onchange="selectOption(${index})">
            <span class="option-text">${option.text}</span>
        `;
        optionsContainer.appendChild(label);
    });
    
    updateProgress();
    updateButtons();
}

function selectOption(index) {
    answers[currentQuestion] = index;
    document.getElementById('nextBtn').disabled = false;
}

function nextQuestion() {
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        displayQuestion();
    } else {
        calculateResult();
    }
}

function prevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        displayQuestion();
    }
}

function updateProgress() {
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
}

function updateButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    prevBtn.style.visibility = currentQuestion > 0 ? 'visible' : 'hidden';
    
    if (currentQuestion === questions.length - 1) {
        nextBtn.textContent = 'See results';
    } else {
        nextBtn.textContent = 'Next';
    }
    
    nextBtn.disabled = answers[currentQuestion] === undefined;
}

function calculateResult() {
    scores = { leon: 0, aguila: 0, delfin: 0, buho: 0, tortuga: 0 };
    
    answers.forEach((answerIndex, questionIndex) => {
        const option = questions[questionIndex].options[answerIndex];
        Object.keys(option.animals).forEach(animal => {
            scores[animal] += option.animals[animal];
        });
    });
    
    showResult();
}

function showResult() {
    const maxAnimal = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);
    const animal = animals[maxAnimal];
    
    document.getElementById('formSection').classList.add('hidden');
    document.getElementById('resultSection').classList.remove('hidden');
    
    document.getElementById('animalEmoji').textContent = animal.emoji;
    document.getElementById('animalName').textContent = animal.name;
    document.getElementById('animalType').textContent = animal.type;
    document.getElementById('animalDescription').textContent = animal.description;
    
    const scoreBreakdown = document.getElementById('scoreBreakdown');
    scoreBreakdown.innerHTML = '<strong style="font-size: 14px; display: block; margin-bottom: 10px; color: #222;">Score by animal:</strong>';
    
    const sortedScores = Object.keys(scores).sort((a, b) => scores[b] - scores[a]);
    sortedScores.forEach(animalKey => {
        const scoreBar = document.createElement('div');
        scoreBar.className = 'score-bar';
        scoreBar.innerHTML = `
            <span class="score-label">${animals[animalKey].name}</span>
            <span class="score-value">${scores[animalKey]}</span>
        `;
        scoreBreakdown.appendChild(scoreBar);
    });
}

function restartTest() {
    currentQuestion = 0;
    scores = { leon: 0, aguila: 0, delfin: 0, buho: 0, tortuga: 0 };
    answers = [];
    
    document.getElementById('formSection').classList.remove('hidden');
    document.getElementById('resultSection').classList.add('hidden');
    
    displayQuestion();
}

displayQuestion();