let operationJustFinished = false;
const OPERANDS = ['+', '−', '÷', "\u00D7"];
const ADD = '+';
const SUBTRACT = '−';
const MULTIPLY = "\u00D7";
const DIVIDE = '÷';

const smallNumberDisplay = document.querySelector('.value-1');
const bigNumberDisplay = document.querySelector('.value-2');

const allClearButton = document.querySelector('.ac-btn');
allClearButton.addEventListener('click', allClear);

const delButton = document.querySelector('.del-btn');
delButton.addEventListener('click', del);

const equalButton = document.querySelector('.equal');
equalButton.addEventListener('click', () => {
    let result = doOperation();
    smallNumberDisplay.textContent = '';
    bigNumberDisplay.textContent = result;
    operationJustFinished = true;
    }  
);

const numberButtons = document.querySelectorAll('.num-btn');
numberButtons.forEach((numButton) => {
    numButton.addEventListener('click', () => {
        updateBigNumber(numButton.textContent);
    })
});

const operandButtons = document.querySelectorAll('.operand');
operandButtons.forEach((operandButton) => {
    operandButton.addEventListener('click', () => {
        updateBigNumber(operandButton.textContent);
    })
});

const decimalButton = document.querySelector('.decimal');
decimalButton.addEventListener('click', () => {
    let bigNumber = bigNumberDisplay.textContent;
    if (!bigNumber.includes('.')) {
        bigNumberDisplay.append('.');
    }
});

function allClear() {
    smallNumberDisplay.textContent = '';
    bigNumberDisplay.textContent='';


}

function del() {

    if (bigNumberDisplay.textContent != '') {
        bigNumberDisplay.textContent = bigNumberDisplay.textContent.slice(0, -1);
    }
}

function doOperation() {
    let smallNumberText = smallNumberDisplay.textContent;
    let operation = smallNumberText.at(-1);
    let firstNumber = Number(smallNumberText.slice(0, -1)); //make sure to check numbers for NaN

    let bigNumberText = bigNumberDisplay.textContent;
    let secondNumber = Number(bigNumberText);

    switch (operation) {
        case ADD:
            return firstNumber + secondNumber;

        case SUBTRACT:
            return firstNumber - secondNumber;

        case MULTIPLY:
            return firstNumber * secondNumber;
        
        case DIVIDE:
            if (secondNumber == 0) {
                alert("No.");
                return;
            }
            return firstNumber/secondNumber;
    }
    return;
}

function enterNumber(value) { //if user clicks a number
    if (operationJustFinished) {
        operationJustFinished = false;
        allClear();
    }
    
    let bigNumber = bigNumberDisplay.textContent;

    if (bigNumber == '') { //if string empty, apppend number 
        bigNumberDisplay.append(value);
        }
    else {
        let lastCharacter = bigNumber.at(-1); //if last input was operation, move that up
        if (OPERANDS.includes(lastCharacter)) {
            smallNumberDisplay.textContent = bigNumber;
            bigNumberDisplay.textContent = '';
            bigNumberDisplay.append(value);
        }
        else {
            bigNumberDisplay.append(value);
        }
    }
}

function enterOperand(value) {
    let bigNumber = bigNumberDisplay.textContent;
    if (bigNumber == '') {
        return;
    }

    let lastCharacter = bigNumber.at(-1);

    if (OPERANDS.includes(lastCharacter)) {
        bigNumberDisplay.textContent = bigNumber.slice(0, -1);  //user chooses operation button when one is already set, change it to most recently chosen
        bigNumberDisplay.append(value);
        return;
    }
    else {
        let lastCharacterSmall =  (smallNumberDisplay.textContent).at(-1);
        if (OPERANDS.includes(lastCharacterSmall)) {
            let result = doOperation();
            result += value;
            smallNumberDisplay.textContent = result;
            bigNumberDisplay.textContent = '';
        }
        else {
            operationJustFinished = false;
            bigNumberDisplay.append(value);
        }
    }

}

function updateBigNumber(value) {

    if (!Number.isNaN(Number(value))) {
        enterNumber(value);
    }
    else {
        if (OPERANDS.includes(value)) {
            enterOperand(value);
        }
    }






/**
 *  logic: if number is blank, can add number. cannot add operand. 
 * 
 *         if number NOT blank and end in number, can append number OR operand. 
 * 
 *         if number NOT blank and end in operand, 
 *              
 *                  if add number: current bigNumber becomes smallNumber. new number added starts off new bigNumber.
 * 
 *                  if add operand: change current operand to whatever operand was clicked. 
 * 
 * 
 */
};