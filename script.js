const bgColorInput = document.getElementById('bgColorInput');
const textColorInput = document.getElementById('textColorInput');
const sampleText = document.getElementById('sampleText');
const hexCode = document.getElementById('hexCode');
const rgbCode = document.getElementById('rgbCode');
const copyBtn = document.getElementById('copyBtn');

const randomBgBtn = document.getElementById('randomBgBtn');
const randomTextBtn = document.getElementById('randomTextBtn');

// Convert HEX to RGB
function hexToRgb(hex) {
    const bigint = parseInt(hex.slice(1), 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return `rgb(${r}, ${g}, ${b})`;
}

// Update Background Color
bgColorInput.addEventListener('input', () => {
    document.body.style.backgroundColor = bgColorInput.value;
    updateCodes(bgColorInput.value);
});

// Update Text Color
textColorInput.addEventListener('input', () => {
    sampleText.style.color = textColorInput.value;
});

// Update HEX and RGB codes
function updateCodes(hex) {
    hexCode.textContent = hex;
    rgbCode.textContent = hexToRgb(hex);
}

// Copy HEX code to clipboard
copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(hexCode.textContent);
    alert(`Copied ${hexCode.textContent} to clipboard!`);
});

// Random Color Generator
function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for(let i=0; i<6; i++){
        color += letters[Math.floor(Math.random()*16)];
    }
    return color;
}

randomBgBtn.addEventListener('click', () => {
    const randomColor = getRandomColor();
    bgColorInput.value = randomColor;
    document.body.style.backgroundColor = randomColor;
    updateCodes(randomColor);
});

randomTextBtn.addEventListener('click', () => {
    const randomColor = getRandomColor();
    textColorInput.value = randomColor;
    sampleText.style.color = randomColor;
});
