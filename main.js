
const generateBtn = document.getElementById('generate-btn');
const lottoNumbersContainer = document.getElementById('lotto-numbers');

// Function to determine color based on number range
function getColorForNumber(number) {
    if (number <= 10) return '#f1c40f'; // Yellow
    if (number <= 20) return '#3498db'; // Blue
    if (number <= 30) return '#e74c3c'; // Red
    if (number <= 40) return '#95a5a6'; // Gray
    return '#2ecc71'; // Green
}

// Function to get the best contrasting text color (black or white)
function getTextColor(hexColor) {
    const r = parseInt(hexColor.substr(1, 2), 16);
    const g = parseInt(hexColor.substr(3, 2), 16);
    const b = parseInt(hexColor.substr(5, 2), 16);
    const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
    return (yiq >= 128) ? '#000' : '#FFF';
}

function generateAndDisplayNumbers() {
    lottoNumbersContainer.innerHTML = ''; // Clear previous sets

    for (let i = 0; i < 5; i++) { // Loop to create 5 sets
        const setContainer = document.createElement('div');
        setContainer.classList.add('lotto-set');

        const setLabel = document.createElement('div');
        setLabel.classList.add('set-label');
        setLabel.textContent = `${i + 1} SET`;
        setContainer.appendChild(setLabel);

        const numbers = new Set();
        while (numbers.size < 6) { // Generate 6 unique numbers
            const randomNumber = Math.floor(Math.random() * 45) + 1;
            numbers.add(randomNumber);
        }

        const sortedNumbers = Array.from(numbers).sort((a, b) => a - b);

        for (const number of sortedNumbers) {
            const numberDiv = document.createElement('div');
            numberDiv.classList.add('lotto-number');
            numberDiv.textContent = number;

            // Get color based on the number's value
            const color = getColorForNumber(number);
            numberDiv.style.backgroundColor = color;
            numberDiv.style.color = getTextColor(color);

            setContainer.appendChild(numberDiv);
        }

        lottoNumbersContainer.appendChild(setContainer);
    }
}

generateBtn.addEventListener('click', generateAndDisplayNumbers);
document.addEventListener('DOMContentLoaded', generateAndDisplayNumbers);
