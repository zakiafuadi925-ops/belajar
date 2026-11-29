function repeatStr(n, s) {
  //   let str = "";
  //   for (let i = 0; i < n; i++) {
  //     str += s;
  //   }

  return s.repeat(n);
}
console.log(repeatStr(3, "*"), "***");
console.log(repeatStr(5, "#"), "#####");
console.log(repeatStr(2, "ha "), "ha ha ");
console.log(repeatStr(0, ""), "");
console.log(repeatStr(0, "I"), "");
console.log(repeatStr(5, ""), "");
console.log(repeatStr(6, "I"), "IIIIII");
console.log(repeatStr(5, "Hello"), "HelloHelloHelloHelloHello");
