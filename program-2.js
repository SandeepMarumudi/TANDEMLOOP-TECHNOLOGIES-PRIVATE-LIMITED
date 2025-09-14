function generateSeries(a) {
  let result = [];
  for (let i = 1; i <= a; i++) {
    result.push(2 * i - 1); 
  return result.join(", ");
}
}

console.log(generateSeries(1)); // 1
console.log(generateSeries(2)); // 1, 3
console.log(generateSeries(3)); // 1, 3, 5
console.log(generateSeries(4)); // 1, 3, 5, 7
console.log(generateSeries(7)); // 1, 3, 5, 7, 9, 11, 13
