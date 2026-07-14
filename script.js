const passwordDisplay = document.querySelector(".display");
const copyButton = document.querySelector(".cpybtn");
const lengthslider = document.querySelector(".slider");
const lengthDisplay = document.querySelector("#Length");
const upperCase = document.querySelector("#uppercase");
const lowerCase = document.querySelector("#lowercase");
const numbers = document.querySelector("#numbers");
const symbols = document.querySelector("#symbols");
const generateButton = document.querySelector(".generate-btn");
const indicator = document.querySelector("#indicator");

let passwordLength = 10;
const symbolsList = "!@#$%^&*()_+{}[]:;<>,.?/~`-=|";

lengthDisplay.innerText = passwordLength;

// Slider
lengthslider.addEventListener("input", () => {
    passwordLength = Number(lengthslider.value);
    lengthDisplay.innerText = passwordLength;

    let percentage = (passwordLength - lengthslider.min) / (lengthslider.max - lengthslider.min) * 100;
    lengthslider.style.background = `linear-gradient(to right, #db2777 ${percentage}%, #d1d5db ${percentage}%)`;
});

// Random Functions
function getRandomUpperCase() {
    return String.fromCharCode(Math.floor(Math.random() * 26) + 65);
}

function getRandomLowerCase() {
    return String.fromCharCode(Math.floor(Math.random() * 26) + 97);
}

function getRandomNumber() {
    return String.fromCharCode(Math.floor(Math.random() * 10) + 48);
}

function getRandomSymbol() {
    return symbolsList[Math.floor(Math.random() * symbolsList.length)];
}

// Generate Password
function generatePassword(hasUpper, hasLower, hasNumber, hasSymbol, length) {

    let password = "";
    const functions = [];

    if (hasUpper) functions.push(getRandomUpperCase);
    if (hasLower) functions.push(getRandomLowerCase);
    if (hasNumber) functions.push(getRandomNumber);
    if (hasSymbol) functions.push(getRandomSymbol);

    if (functions.length === 0) {
        alert("Please select at least one character type.");
        return "";
    }

    while (password.length < length) {
        const randomFunc = functions[Math.floor(Math.random() * functions.length)];
        password += randomFunc();
    }

    return password.slice(0, length);
}

// Generate Button
generateButton.addEventListener("click", () => {

    const hasUpper = upperCase.checked;
    const hasLower = lowerCase.checked;
    const hasNumber = numbers.checked;
    const hasSymbol = symbols.checked;

    const password = generatePassword(hasUpper,
        hasLower,
        hasNumber,
        hasSymbol,
        passwordLength);

    passwordDisplay.value = password;
    updateStrength(password);
});

// Copy Button
copyButton.addEventListener("click", async () => {

    if (passwordDisplay.value === "") {
        alert("Generate a password first!");
        return;
    }

    await navigator.clipboard.writeText(passwordDisplay.value);
    alert("Password copied to clipboard!");
});


function updateStrength(password) {
    if(password.length<6) {
        indicator.style.background="red";
        indicator.style.boxShadow="0 0 10px red";
    }
    else if(password.length<10) {
        indicator.style.background="orange";
        indicator.style.boxShadow="0 0 10px orange";
    }
    else{
        indicator.style.background="green";
        indicator.style.boxShadow="0 0 10px green";
    }
}

