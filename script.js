let smallNumber = 0;
let bigNumber = 0;
let currentOperand = '';

let smallNumberDisplay = document.querySelector('.value-1');
let bigNumberDisplay = document.querySelector('.value-2');

let allClearButton = document.querySelector('.ac-btn');
allClearButton.addEventListener('click', allClear);

let delButton = document.querySelector('del-btn');


function allClear() {
    smallNumber, bigNumber = 0, 0;
    currentOperand = '';
    smallNumberDisplay.textContent = '';
    bigNumberDisplay.textContent='';
}

function updateDisplay() {

}


function updateBigNumber() {

};