function calculator(a, b, operation) {
  if (operation === "add") {
    return a + b;
  } else if (operation === "subtract") {
    return a - b;
  } else if (operation === "multiply") {
    return a * b;
  } else if (operation === "divide") {
    if (b === 0) {
      return "Error: Division by zero!";
    }
    return a / b;
  } else {
    return "Invalid operation!";
  }
}


console.log("Addition:", calculator(10.5, 5.5, "add"));       
console.log("Subtraction:", calculator(20, 8, "subtract"));   
console.log("Multiplication:", calculator(7, 6, "multiply")); 
console.log("Division:", calculator(12, 3, "divide"));        
console.log("Divide by zero:", calculator(12, 0, "divide"));  
