// function squareSum(numbers) {
//   let total = 0;
//   for (let i = 0; i < numbers.length; i++) {
//     total += numbers[i] * numbers[i];
//   }
//   return total;
// }

// forEach

// const squareSum = (numbers) => {
//   let total = 0;
//   numbers.forEach((n) => {
//     total += n * n;
//   });
//   return total;
// };

// .reduce

const squareSum = (numbers) => numbers.reduce((acc, n) => acc + n * n, 0);

console.log(squareSum([1, 2]), 5);
console.log(squareSum([0, 3, 4, 5]), 50);
console.log(squareSum([]), 0);
