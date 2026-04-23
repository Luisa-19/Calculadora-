let display = document.getElementById(".display");
let currentInput="";
let currentOperador="";

function numero(value) {
  currentInput += value;
  display.textcontent = currentInput;
}

function operador(operator) {
  if(currentInput ==="" && operator !==".")return
  currentInput += operator;
  display.textcontent= currentInput;
}

function calcular() {
  try {
    let result = eval(currentInput)
    if(!Number.isInteger(result)){
      result = result.tofixed(2)
    }
    currentInput = result
    display.textcontent = currentInput
  } catch {
    display.textcontent = "Error";
    currentInput ="";
  }
}
function cleardisplay(){
  currentInput ="";
  display.textcontent = currentInput;
}