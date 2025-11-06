// why looops?
//loops help us repeat code without rewriting it.
//If a task needs to be done multiple times (e.g., printing 1–10, going through an array, or
// checking each character in a string), loops are the backbone.
//for, while, do-while, for-in, for-of
//kha sy jana hai -> kha tak jana hai -> kaisy jana hai
//for loop
for (let i = 1; i < 10; i++) {
  // console.log(i);
}
//kha sy jana hai -> kab rukna hai -> kaisy jana hai
//while loop
let i = 1;
while (i < 10) {
  // console.log(i);
  i++;
}
//do while loop
let j = 1;
do {
  // console.log(j);
  j++;
} while (j < 10);
//break loop
for (let i = 1; i < 10; i++) {
  // console.log(i);
  if (i === 8) break;
}
//continue loop
for (let i = 1; i < 10; i++) {
  // console.log(i);
  if (i === 8) continue;
}

//p q 1
//print even numbers from 1 to 10
for (let i = 1; i <= 10; i++) {
  // console.log(i);
}
//p q 2
//print odd numbers from 10 to 1 while loop
for (let i = 10; i > 0; i--) {
  // console.log(i);
}
// while
let u = 10;
while (i > 0) {
  // console.log(i);
  i--;
}
//print even no. 1 to 20 for loop
for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    // console.log(i);
  }
}
//print odd no. 1 to 15 while loop
let y = 1;
while (y <= 15) {
  if (y % 2 === 1) {
    // console.log(y);
  }
  y++;
}
// print the multiplacation table of 5
for (let i = 1; i <= 10; i++) {
  // console.log(`5 * ${i} = ${5 * i}`);
}
for (let i = 1; i <= 10; i++) {
  // console.log(`7 * ${i} = ${7 * i}`);
}
//q6
//find the sum of numbers from 1 to 100 using for lopp
let sum = 0;
for (let i = 1; i < 101; i++) {
  sum = sum + i;
}
// console.log(sum);
//q7
//print all number divisible by 3 from 1 to 50
for (let i = 1; i <= 50; i++) {
  if (i % 3 === 0) {
    // console.log(i);
  }
}
//q8
//ask user for a number and print whether each  number from 1 to that number is even or odd
//(1, is odd, 2 is even)
// let val = prompt("give a number");
// for (let i = 1; i <= val; i++) {
//   if (i % 2 === 0) {
//     console.log(`${i} is even`);
//   } else {
//     console.log(`${i} is odd`);
//   }
// }
//q9
for (let i = 1; i <= 100; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    // console.log(i);
  }
}
for (let i = 1; i < 11; i++) {
  if (i % 7 === 0) continue;
  console.log(i);
}
let count = 0;
for (let o = 1; o < 101; o++) {
  if (o % 2 === 1) {
    count++;
    console.log(o);
  }
  if (count === 5) break;
}
for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}
// Write a loop that prints the multiplication table of 5.
for (let u = 1; u <= 10; u++) {
  console.log(`5* ${u} = ${5 * u}`);

}
let str = "Uzair";
let reversed = "";

for (let i = str.length - 1; i >= 0; i--) {
  reversed += str[i];
}

console.log(reversed);
