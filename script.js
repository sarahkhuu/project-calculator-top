let currentOperand = '';
const OPERANDS = ['+', '−', '÷', "\u00D7"];

const smallNumberDisplay = document.querySelector('.value-1');
const bigNumberDisplay = document.querySelector('.value-2');

const allClearButton = document.querySelector('.ac-btn');
allClearButton.addEventListener('click', allClear);

const delButton = document.querySelector('.del-btn');
delButton.addEventListener('click', del);

const equalButton = document.querySelector('.equal');
equalButton.addEventListener('click', doOperation);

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

function allClear() {
    currentOperand = '';
    smallNumberDisplay.textContent = '';
    bigNumberDisplay.textContent='';


}

function del() {
    if (bigNumberDisplay.textContent != '') {
        bigNumberDisplay.textContent = bigNumberDisplay.textContent.slice(0, -1);
    }
}

function doOperation() {
    return;
}


function updateBigNumber(value) {
    let bigNumber = bigNumberDisplay.textContent;

    if (bigNumber == '') { //if string empty, only make allow input to be number
        if (!OPERANDS.includes(value)) {
             bigNumberDisplay.append(value);
            return;
        }
        else {
            return;
        }  
    }

    let lastCharacter = bigNumber.at(-1);

    if (!OPERANDS.includes(lastCharacter)) {
        bigNumberDisplay.append(value);
        return;
    }

    if (OPERANDS.includes(lastCharacter)) { //OPERATION SET (user chose add, subtract, divide, or multiply)
        
        if (OPERANDS.includes(value)) {
            bigNumberDisplay.textContent = bigNumber.slice(0, -1);
            bigNumberDisplay.append(value);
        }
        else {
            smallNumberDisplay.textContent = bigNumberDisplay.textContent;
            bigNumberDisplay.textContent ='';
            bigNumberDisplay.append(value);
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