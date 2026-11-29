function makeNegative(num) {
  //   if (num > 0) {
  //     return -num;
  //   }
  //   return num;

  // menggunakan ternary operator
  return num > 0 ? -num : num;
}

console.log(makeNegative(42), -42);
console.log(makeNegative(-42), -42);
console.log(makeNegative(0), -42);
