// operators
// arthmatic, comparison(22<22 true ths type), logical, assighnment(=), ternary, unary,
// + - (/ divide)  *//(multiply) %//(modulus) **
// =
//  == ===(comparing   12 == 13 (false))  12 == "12"(true) 12 === "12"false
// < > <= >= ! !=(not strict comparison) !==(strict) !!
// && (true && TRue agr dono ans true ho gy toh true aye g otherwiae one side change can anas is false    true && False the ans is false )
// ||
// ?:
// operators;
// let a = 12;
// a += 3;
// a -= 11;
// a *= 2;
// a /= 2;
// a %= 3;

// a = 1;value ans
// ternary operators

// 12 > 13 ? console.log(true) : console.log("ertg");

//practice question
let x = 10;
let y = 20;
if (x > 5 && y < 25) {
  console.log("A");
} else {
  console.log("B");
}

//p q 2
let isAdmin = true;
let isLoggedIn = false;
if (isAdmin || isLoggedIn) {
  console.log("Access granted"); //access granted console
} else {
  console.log("Access deniet");
}
//p q 3
let temp = 35;
if (!(temp < 30)) {
  console.log("hot");
} else {
  console.log("pleasant");
}
//p q 4
let a = 0;
if (a) {
  console.log("truthy");
} else {
  console.log("falsly");
}
//5

let points = 190;
let status =
  points > 100
    ? "gold"
    : points > 95
    ? "silver"
    : points > 120
    ? "bronze"
    : "fail";
console.log(status);
//6
let loggedIn = true;
let hasToken = false;
let access = loggedIn && hasToken ? "Allow" : "Deny";
console.log(access);

let e = 7;
--e;
console.log(e);

let ali = 3;
let al = ali++;
console.log(ali, al);
//ans 4,3
let q = 3;
let p = ++q;
console.log(q, p);
//ans 4,4
let m = 3;
let n = --m;
console.log(q, p);
//ans 4,4
let g = 5;
let result = g++ + ++g;
console.log(result);
//ans 12ss

let likes = 120;
function likepost() {
  return ++likes;
}
console.log(likepost());
console.log(likes);

//ans 121,121
let u = 5;
let b = a++;
console.log(a, b);
//ans 6,5
//complex example
let r = 4;
let i = 4;
let whatResult = r++ + ++i - --r + i--;
console.log(whatResult);







