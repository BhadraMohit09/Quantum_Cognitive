document.addEventListener('DOMContentLoaded', () => {
    const inputField = document.getElementById('input-field');
    const calculateBtn = document.getElementById('calculate-btn');
    const outputText = document.getElementById('output-text');
    const loadingDots = document.getElementById('loading-dots');
    const loadingScreen = document.getElementById('loading-screen');
    const loadingText = document.getElementById('loading-text');
    const calculatorContainer = document.querySelector('.calculator-container');

    const thinkingMessages = [
        "Initializing quantum algorithms...",
        "Executing probabilistic deep-learning protocols...",
        "Recalibrating for human error... (error detected)",
        "Consulting the oracle of arbitrary logic...",
        "Running a full system diagnostic...",
        "Deeply pondering the meaning of this query...",
        "Almost there... just a few more parallel universes to check."
    ];

    const bootUpMessages = [
        "Starting core modules...",
        "Connecting to the mainframe...",
        "Establishing encrypted link...",
        "System check complete.",
        "System ready."
    ];

    calculateBtn.addEventListener('click', processCalculation);
    inputField.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            processCalculation();
        }
    });

    const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

    async function startBootSequence() {
        for (const message of bootUpMessages) {
            loadingText.textContent = message;
            await delay(1500); // Wait 1.5 seconds per message
        }

        // Hide the loading screen and show the calculator
        loadingScreen.classList.add('fade-out');
        await delay(1000); // Match CSS transition duration
        loadingScreen.style.display = 'none';
        calculatorContainer.style.opacity = '1';
    }

    async function processCalculation() {
        const problem = inputField.value;

        const validPattern = /^[0-9+\-*/().\s]+$/;
        
        if (!problem.trim() || !validPattern.test(problem)) {
            outputText.textContent = "Invalid input. Please use numbers and operators only.";
            return;
        }

        disableControls(true);
        loadingDots.style.display = 'block';

        for (const message of thinkingMessages) {
            outputText.textContent = message;
            await delay(2500); 
        }

        const wrongAnswer = generateWrongAnswer(problem);
        outputText.textContent = `Result: ${wrongAnswer}`;
        loadingDots.style.display = 'none';

        await delay(3000); 
        disableControls(false);
    }

    function disableControls(state) {
        inputField.disabled = state;
        calculateBtn.disabled = state;
        calculateBtn.style.opacity = state ? 0.5 : 1;
        inputField.value = state ? '' : inputField.value;
        if (!state) {
            inputField.focus();
        }
    }

    function generateWrongAnswer(problem) {
        try {
            const correctAnswer = eval(problem.replace(/[^-()\d/*+.]/g, ''));
            let wrongAnswer;
            const logic = Math.floor(Math.random() * 4);
            
            switch (logic) {
                case 0:
                    wrongAnswer = (correctAnswer + (Math.random() * 3 + 1)).toFixed(2);
                    break;
                case 1:
                    wrongAnswer = correctAnswer + 10 + Math.floor(Math.random() * 5);
                    break;
                case 2:
                    wrongAnswer = (correctAnswer / 2 + Math.floor(Math.random() * 3)).toFixed(2);
                    break;
                case 3:
                    wrongAnswer = eval(problem.replace('+', '*').replace('-', '+').replace('*', '-'));
                    break;
                default:
                    wrongAnswer = "Computation failed. Please reboot the system.";
            }
            return wrongAnswer;
        } catch (e) {
            return "Syntax Error. The AI is confused.";
        }
    }

    // Call the boot sequence on page load
    startBootSequence();
});