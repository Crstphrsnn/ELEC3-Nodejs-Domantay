// Full name: Cristopherson T. Domantay
// Section: IV-BSIT-C
function formatResult(operation, firstNumber, secondNumber, result) {
  const symbols = {
    add: "+",
    subtract: "-",
    multiply: "*",
    divide: "/"
  };

  if (operation === "average") {
    return `Average of ${firstNumber} and ${secondNumber} = ${result}`;
  }

  return `${firstNumber} ${symbols[operation]} ${secondNumber} = ${result}`;
}

module.exports = { formatResult };