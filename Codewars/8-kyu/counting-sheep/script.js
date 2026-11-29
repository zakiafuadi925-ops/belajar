function countSheeps(sheep) {
  //   let sum = 0;
  //   for (let i = 0; i < sheep.length; i++) {
  //     if (sheep[i] === true) {
  //       sum++;
  //     }
  //   }
  //   return sum;

  // menggunakan filter().length
  return sheep.filter((sheep) => sheep).length;
}

let sheep = [
  true,
  true,
  true,
  false,
  true,
  true,
  true,
  true,
  true,
  false,
  true,
  false,
  true,
  false,
  false,
  true,
  true,
  true,
  true,
  true,
  false,
  false,
  true,
  true,
];

console.log(countSheeps(sheep));
