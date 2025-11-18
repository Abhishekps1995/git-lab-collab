function sum(a, b) {
  return a + b;
}

console.log("Sum is:", sum(2, 3));

function multiply(a, b) {
  return a * b;
}

console.log("Multiply is:", multiply(2, 3));

function safeSum(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new Error("Inputs must be numbers");
  }
  return a + b;
}

console.log("Safe sum is:", safeSum(4, 5));
