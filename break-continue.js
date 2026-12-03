// BREAK    : Menghentikan looping
// CONTINUE : Melewati 1x looping

// BREAK
for (let i = 5; i <= 10; i++) {
  console.log(i); // 5 -> 6 -> 7
  if (i === 7) break;
}

// CONTINUE
for (let i = 5; i <= 10; i++) {
  if (i === 7) continue;
  console.log(i);
}

const randomStr = 'Belajar'; // 7
console.log(randomStr[0]);
console.log(randomStr[1]);
console.log(randomStr[2]);
console.log(randomStr[3]);
console.log(randomStr[4]);
console.log(randomStr[5]);
console.log(randomStr[6]);
// ...
console.log(randomStr[13]);
for (let i = 0; i < randomStr.length; i++) {
  // 0-6
  console.log(randomStr[i]);
}

{
  const randomStr = 'Belajar';
  const findChar = 'a';

  for (let i = 0; i < randomStr.length; i++) {
    if (randomStr[i] === findChar) {
      console.log(i);
      break;
    }
  }
}
