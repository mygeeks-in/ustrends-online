// Quiz questions data
const quizQuestions = {
    science: [
        {
            question: "What is the name of the bioluminescent worm found in NZ's Waitomo Caves?",
            options: ["Glow-worm", "Firefly", "Lantern Beetle", "Shine Bug"],
            correctAnswer: 0,
            explanation: "The Waitomo Caves in New Zealand are famous for the Arachnocampa luminosa, a species of glow-worm that creates a starry night effect on the cave ceilings."
        },
        {
            question: "Which flightless bird is a national symbol of New Zealand?",
            options: ["Moa", "Pukeko", "Kiwi", "Takahe"],
            correctAnswer: 2,
            explanation: "The Kiwi, a nocturnal and flightless bird, is the most well-known national symbol of New Zealand. New Zealanders are even colloquially known as 'Kiwis'."
        },
        {
            question: "What natural phenomenon is frequently seen in Canada's northern skies?",
            options: ["Solar Eclipse", "Aurora Borealis", "Lunar Halo", "Ball Lightning"],
            correctAnswer: 1,
            explanation: "The Aurora Borealis, or Northern Lights, is a spectacular natural light show visible in Canada's northern regions, particularly in the 'Aurora Oval'."
        },
        {
            question: "What is a 'tarn' in the context of NZ and Canadian geography?",
            options: ["A coastal inlet", "A small mountain lake", "A type of glacier", "A volcanic crater"],
            correctAnswer: 1,
            explanation: "A tarn is a small mountain lake, especially one that collects in a cirque excavated by a glacier. They are common in the mountainous regions of both countries."
        },
        {
            question: "Which large mammal is a symbol of Canada's wilderness?",
            options: ["Grizzly Bear", "Moose", "Bison", "Wolverine"],
            correctAnswer: 1,
            explanation: "The moose is an iconic symbol of Canada's vast wilderness, known for its towering antlers and massive size. It's found in forests across the country."
        }
    ],
    history: [
        {
            question: "What treaty is considered the founding document of New Zealand?",
            options: ["Treaty of Versailles", "Treaty of Waitangi", "Treaty of Paris", "The Magna Carta"],
            correctAnswer: 1,
            explanation: "The Treaty of Waitangi was signed in 1840 between the British Crown and Māori chiefs, and is considered New Zealand's founding document."
        },
        {
            question: "Canada became a self-governing dominion in what year?",
            options: ["1776", "1812", "1867", "1901"],
            correctAnswer: 2,
            explanation: "Canada was formed as a self-governing dominion on July 1, 1867, with the confederation of three British colonies. This date is celebrated as Canada Day."
        },
        {
            question: "The 'Klondike Gold Rush' took place in which Canadian territory?",
            options: ["British Columbia", "Alberta", "Nunavut", "Yukon"],
            correctAnswer: 3,
            explanation: "The Klondike Gold Rush was a migration by an estimated 100,000 prospectors to the Klondike region of the Yukon in north-western Canada from 1896 to 1899."
        },
        {
            question: "Which group of indigenous people are native to New Zealand?",
            options: ["Aboriginals", "Sami", "Māori", "Inuit"],
            correctAnswer: 2,
            explanation: "The Māori are the indigenous Polynesian people of mainland New Zealand (Aotearoa). Their language, culture, and history are central to NZ's identity."
        },
        {
            question: "What historic landmark connects eastern and western Canada by rail?",
            options: ["The Last Spike", "The Golden Gate", "The CN Tower", "The Confederation Bridge"],
            correctAnswer: 0,
            explanation: "The 'Last Spike' of the Canadian Pacific Railway was driven in 1885 at Craigellachie, British Columbia, symbolizing the completion of the transcontinental railway."
        }
    ],
    geography: [
        {
            question: "What is the highest mountain in New Zealand?",
            options: ["Mount Cook", "Mount Aspiring", "Mount Taranaki", "Mount Ruapehu"],
            correctAnswer: 0,
            explanation: "Aoraki / Mount Cook is the highest mountain in New Zealand, reaching a height of 3,724 metres (12,218 ft)."
        },
        {
            question: "Which of these is the largest island in Canada?",
            options: ["Vancouver Island", "Newfoundland", "Baffin Island", "Prince Edward Island"],
            correctAnswer: 2,
            explanation: "Baffin Island, in the territory of Nunavut, is the largest island in Canada and the fifth-largest island in the world."
        },
        {
            question: "What is the capital city of New Zealand?",
            options: ["Auckland", "Christchurch", "Wellington", "Queenstown"],
            correctAnswer: 2,
            explanation: "Wellington is the capital city of New Zealand. It is the world's southernmost capital of a sovereign state."
        },
        {
            question: "The Bay of Fundy, known for the world's highest tides, is located in which country?",
            options: ["New Zealand", "Canada", "Both", "Neither"],
            correctAnswer: 1,
            explanation: "The Bay of Fundy is located on the Atlantic coast of Canada, between the provinces of New Brunswick and Nova Scotia."
        },
        {
            question: "Milford Sound, a famous fiord, is located in which NZ national park?",
            options: ["Abel Tasman", "Tongariro", "Fiordland", "Aoraki/Mount Cook"],
            correctAnswer: 2,
            explanation: "Milford Sound is a world-renowned fiord in the southwest of New Zealand’s South Island, within Fiordland National Park."
        }
    ],
    entertainment: [
        {
            question: "The 'Lord of the Rings' trilogy was famously filmed in which country?",
            options: ["Canada", "New Zealand", "Scotland", "Iceland"],
            correctAnswer: 1,
            explanation: "Peter Jackson's 'Lord of the Rings' film trilogy was filmed entirely in New Zealand, showcasing its stunning landscapes as Middle-earth."
        },
        {
            question: "Which famous singer-songwriter hails from Stratford, Ontario, Canada?",
            options: ["Drake", "The Weeknd", "Justin Bieber", "Shawn Mendes"],
            correctAnswer: 2,
            explanation: "Justin Bieber was born and raised in Stratford, Ontario. He was discovered after posting videos on YouTube."
        },
        {
            question: "What traditional Māori war dance is famously performed by NZ sports teams?",
            options: ["Siva Tau", "Haka", "Cibi", "Kailao"],
            correctAnswer: 1,
            explanation: "The Haka is a ceremonial dance in Māori culture. It is famously performed by New Zealand's All Blacks rugby team before matches."
        },
        {
            question: "Which Canadian actor is known for playing 'Deadpool'?",
            options: ["Ryan Gosling", "Ryan Reynolds", "Seth Rogen", "Keanu Reeves"],
            correctAnswer: 1,
            explanation: "Ryan Reynolds, who was born in Vancouver, British Columbia, is famous for his role as the witty anti-hero Deadpool."
        },
        {
            question: "Which NZ filmmaker directed 'Thor: Ragnarok' and 'Jojo Rabbit'?",
            options: ["Peter Jackson", "Jane Campion", "Taika Waititi", "Niki Caro"],
            correctAnswer: 2,
            explanation: "Taika Waititi is a celebrated New Zealand director, writer, and actor known for his unique comedic and visual style in films like 'Thor: Ragnarok'."
        }
    ],
    sports: [
        {
            question: "What is the national sport of Canada (officially, there are two)?",
            options: ["Hockey and Lacrosse", "Hockey and Curling", "Baseball and Football", "Soccer and Rugby"],
            correctAnswer: 0,
            explanation: "Canada's official national sports are Lacrosse (summer) and Ice Hockey (winter)."
        },
        {
            question: "What is the name of New Zealand's national rugby team?",
            options: ["The Wallabies", "The Springboks", "The All Blacks", "The Kiwis"],
            correctAnswer: 2,
            explanation: "The All Blacks are New Zealand's national men's rugby union team. They are one of the most successful teams in international rugby."
        },
        {
            question: "Which city in Canada hosted the 2010 Winter Olympics?",
            options: ["Calgary", "Montreal", "Toronto", "Vancouver"],
            correctAnswer: 3,
            explanation: "Vancouver, British Columbia, hosted the 2010 Winter Olympics, with events also held in nearby Whistler."
        },
        {
            question: "Bungee jumping was first commercialized near which NZ city?",
            options: ["Auckland", "Wellington", "Christchurch", "Queenstown"],
            correctAnswer: 3,
            explanation: "The world's first commercial bungee jump was established by A.J. Hackett at the Kawarau Gorge Suspension Bridge near Queenstown in 1988."
        },
        {
            question: "Who is the most famous hockey player to ever come from Canada?",
            options: ["Sidney Crosby", "Mario Lemieux", "Wayne Gretzky", "Bobby Orr"],
            correctAnswer: 2,
            explanation: "Wayne Gretzky, often nicknamed 'The Great One,' is widely regarded as the greatest hockey player of all time."
        }
    ],
    technology: [
        {
            question: "What does 'poutine' consist of?",
            options: ["Fries, cheese curds, gravy", "Fries, melted cheese, bacon", "Mashed potatoes, gravy", "Fried dough with sugar"],
            correctAnswer: 0,
            explanation: "Poutine is a classic Canadian dish originating from Quebec, made with french fries and cheese curds topped with a brown gravy."
        },
        {
            question: "A 'Hāngī' is a traditional NZ Māori method of cooking using what?",
            options: ["A deep fryer", "A heated earth oven", "A clay pot", "A smoker"],
            correctAnswer: 1,
            explanation: "A Hāngī involves digging a pit in the ground, heating stones in it with a large fire, placing baskets of food on top, and covering everything with earth to cook for several hours."
        },
        {
            question: "What sweet treat is named after a Russian ballerina who visited NZ & Australia?",
            options: ["Lamington", "Pavlova", "Nanaimo Bar", "Butter Tart"],
            correctAnswer: 1,
            explanation: "The Pavlova, a meringue-based dessert, was named in honor of the Russian ballerina Anna Pavlova during her tours of New Zealand and Australia in the 1920s."
        },
        {
            question: "What is a 'Caesar' in Canada?",
            options: ["A type of salad", "A historical leader", "A cocktail with Clamato", "A brand of coffee"],
            correctAnswer: 2,
            explanation: "The Caesar is Canada's national cocktail, made with vodka, Clamato juice (a blend of tomato and clam juice), hot sauce, and Worcestershire sauce."
        },
        {
            question: "Which of these is a popular meat pie filling in New Zealand?",
            options: ["Steak and Cheese", "Mince and Cheese", "Potato Top", "All of the above"],
            correctAnswer: 3,
            explanation: "Meat pies are a cultural icon in New Zealand, and all of these are extremely popular and classic fillings found in bakeries across the country."
        }
    ]
};

// Game state variables
let currentQuestion = 0;
let score = 0;
let selectedOption = null;
let currentCategory = '';
let questions = [];

// DOM elements
const categorySelector = document.getElementById('category-selector');
const quizContainer = document.getElementById('quiz-container');
const quizCard = document.getElementById('quiz-card');
const questionElement = document.getElementById('question');
const optionsContainer = document.getElementById('options-container');
const flipBtn = document.getElementById('flip-btn');
const nextBtn = document.getElementById('next-btn');
const scoreElement = document.getElementById('score');
const resultText = document.getElementById('result-text');
const explanationElement = document.getElementById('explanation');
const progressElement = document.getElementById('progress');
const resultsContainer = document.getElementById('results-container');
const finalScoreElement = document.getElementById('final-score');
const totalQuestionsElement = document.getElementById('total-questions');
const scoreMessageElement = document.getElementById('score-message');
const restartBtn = document.getElementById('restart-btn');

// Initialize the game
function initGame() {
    // Event listeners for category selection
    document.querySelectorAll('.category').forEach(category => {
        category.addEventListener('click', function() {
            currentCategory = this.getAttribute('data-category');
            startQuiz(currentCategory);
        });
    });
    
    // Event listeners for game controls
    flipBtn.addEventListener('click', flipCard);
    nextBtn.addEventListener('click', nextQuestion);
    restartBtn.addEventListener('click', restartGame);
}

// Start the quiz for the selected category
function startQuiz(category) {
    // Hide category selector and show quiz container
    categorySelector.style.display = 'none';
    quizContainer.style.display = 'block';
    
    // Set up questions for the selected category
    questions = quizQuestions[category];
    
    // Reset game state
    currentQuestion = 0;
    score = 0;
    scoreElement.textContent = score;
    
    // Load first question
    loadQuestion();
}

// Load the current question
function loadQuestion() {
    const question = questions[currentQuestion];
    questionElement.textContent = question.question;
    
    // Clear previous options
    optionsContainer.innerHTML = '';
    
    // Add new options
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.classList.add('option');
        optionElement.textContent = option;
        optionElement.dataset.index = index;
        optionElement.addEventListener('click', selectOption);
        optionsContainer.appendChild(optionElement);
    });
    
    // Reset selection
    selectedOption = null;
    flipBtn.disabled = true;
    
    // Update progress bar
    const progress = ((currentQuestion) / questions.length) * 100;
    progressElement.style.width = `${progress}%`;
}

// Handle option selection
function selectOption(event) {
    // Remove selected class from all options
    document.querySelectorAll('.option').forEach(option => {
        option.classList.remove('selected');
    });
    
    // Add selected class to clicked option
    event.target.classList.add('selected');
    selectedOption = parseInt(event.target.dataset.index);
    flipBtn.disabled = false;
}

// Flip the card to show result
function flipCard() {
    const question = questions[currentQuestion];
    const isCorrect = selectedOption === question.correctAnswer;
    
    // Mark correct/incorrect answers
    document.querySelectorAll('.option').forEach(option => {
        const optionIndex = parseInt(option.dataset.index);
        if (optionIndex === question.correctAnswer) {
            option.classList.add('correct');
        } else if (optionIndex === selectedOption && !isCorrect) {
            option.classList.add('incorrect');
        }
    });
    
    // Update score if correct
    if (isCorrect) {
        score++;
        scoreElement.textContent = score;
        resultText.textContent = "Correct!";
        resultText.style.color = "#2e7d32";
        createConfetti();
    } else {
        resultText.textContent = "Incorrect!";
        resultText.style.color = "#c62828";
    }
    
    explanationElement.textContent = question.explanation;
    
    // Flip the card
    quizCard.classList.add('flipped');
}

// Move to the next question
function nextQuestion() {
    currentQuestion++;
    
    if (currentQuestion < questions.length) {
        // Load next question
        quizCard.classList.remove('flipped');
        loadQuestion();
    } else {
        // Game over
        showResults();
    }
}

// Show final results
function showResults() {
    quizContainer.style.display = 'none';
    resultsContainer.style.display = 'block';
    
    finalScoreElement.textContent = score;
    totalQuestionsElement.textContent = questions.length;
    
    // Set score message based on performance
    const percentage = (score / questions.length) * 100;
    
    if (percentage >= 80) {
        scoreMessageElement.textContent = "Excellent job! You're a true travel expert!";
    } else if (percentage >= 60) {
        scoreMessageElement.textContent = "Great effort! You know your way around!";
    } else if (percentage >= 40) {
        scoreMessageElement.textContent = "Not bad! Keep exploring!";
    } else {
        scoreMessageElement.textContent = "Keep practicing! You'll get better!";
    }
    
    if (percentage >= 60) {
        createConfetti();
    }
}

// Restart the game
function restartGame() {
    resultsContainer.style.display = 'none';
    categorySelector.style.display = 'grid';
    currentQuestion = 0;
    score = 0;
}

// Create confetti animation
function createConfetti() {
    const colors = ['#81d4fa', '#a5d6a7', '#fff59d', '#ffcc80', '#b39ddb', '#f48fb1'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.width = Math.random() * 15 + 5 + 'px';
        confetti.style.height = Math.random() * 15 + 5 + 'px';
        confetti.style.animationDelay = Math.random() * 2 + 's';
        
        document.body.appendChild(confetti);
        
        // Remove confetti after animation completes
        setTimeout(() => {
            confetti.remove();
        }, 2000);
    }
}

// Initialize the game when the page loads
window.addEventListener('DOMContentLoaded', initGame);