function generateSeries(a) {
  let result = [];
  let length = (a % 2 === 0) ? a - 1 : a; 

  for (let i = 1; i <= length; i++) {
    result.push(2 * i - 1); 
  }

  return result.join(", ");
}


console.log(generateSeries(1)); // 1
console.log(generateSeries(2)); // 1
console.log(generateSeries(3)); // 1, 3, 5
console.log(generateSeries(4)); // 1, 3, 5
console.log(generateSeries(5)); // 1, 3, 5, 7, 9
console.log(generateSeries(6)); // 1, 3, 5, 7, 9
