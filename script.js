const resultEL = document.getElementById('result');
const lengthEL = document.getElementById('length');
const uppercaseE1 = document.getElementById('uppercase');
const lowercaseE1 = document.getElementById('lowercase');
const numbersE1 = document.getElementById('numbers');
const symbolsE1 = document.getElementById('symbols');
const generateE1 = document.getElementById('generate');
const clipboardE1 = document.getElementById('clipboard');

const randomfunc = {
    lower: getRandomLower,
    upper: getRandomUpper,
    number: getRandomNumber,
    symbol: getRandomSymbol
};

generateE1.addEventListener('click', () => {
    const length = +lengthEL.value;
    const hasLower = lowercaseE1.checked;
    const hasUpper = uppercaseE1.checked;
    const hasNumber = numbersE1.checked;
    const hasSymbol = symbolsE1.checked;

    resultEL.innerText = generatePassword(
        hasLower, 
        hasUpper, 
        hasNumber, 
        hasSymbol, 
        length
    );
});

function generatePassword(lower, upper, number, symbol, length) {
    let generatedPassword = '';

    const typeCount = lower + upper + number + symbol;

    const typeArray = [
        { lower }, 
        { upper }, 
        { number }, 
        { symbol }
    ].filter(item => Object.values(item)[0]);

    if (typeCount === 0) return '';

    for (let i = 0; i < length; i += typeCount) {
        typeArray.forEach(type => {
            const funcName = Object.keys(type)[0];
            generatedPassword += randomfunc[funcName]();
        });
    }

    return generatedPassword.slice(0, length);
}

// character generators
function getRandomLower() {
    return String.fromCharCode(Math.floor(Math.random() * 26) + 97);
}

function getRandomUpper() {
    return String.fromCharCode(Math.floor(Math.random() * 26) + 65);
}

function getRandomNumber() {
    return String.fromCharCode(Math.floor(Math.random() * 10) + 48);
}

function getRandomSymbol() {
    const symbols = "!@#$%^&*(){}[]=<>/,.";
    return symbols[Math.floor(Math.random() * symbols.length)];
}
clipboardE1.addEventListener('click', () => {
    const textarea = document.createElement('textarea');
    const password = resultEL.innerText;
    if (!password) { return; }

    textarea.value = password;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    textarea.remove();
    alert('Password copied to clipboard');
});
