//🧠 What are Functions?
// Functions are blocks of reusable logic.
// Instead of repeating the same task again and again, wrap it in a function and reuse it with
// different inputs.
// Think of a function like a vending machine:
// Input: you give money + item code
// Output: it gives you the item
// Logic: hidden inside
//function use case
function ali() {
  console.log("Hello Ali");
  console.log("Hello Ali");
  console.log("Hello Ali");
  console.log("Hello Ali");
  console.log("Hello Ali");
  console.log("Hello Ali");
}
ali();
//function declaration
function hny() {
  console.log("happy New Year");
}
//f expression
let fnc = function () {
  console.log("this is a function expression");
};
//fat arow function
let func = () => {};
//parameters vs sarguments
function dance(name) {
  console.log(`${name} is dancing`);
}
dance("chaha");
dance("ahmad");
dance("sara");
function greet(name) {
  console.log("Hello " + name);
}

greet("Uzair"); // Argument: Uzair
greet("Imran");
greet("Uzair"); // Argument: Uzair
greet("awais");
function addNumbers(a, b) {
  console.log("Sum = " + (a + b));
}

addNumbers(5, 7); // Arguments: 5, 7
addNumbers(1234, 20);

function addMembers(a, b) {
  console.log(`Team members =` + (a + b));
}
addMembers("aslam", " ahmad");
addMembers("asl", " ahd");

function printTable(num) {
  for (let i = 1; i <= 10; i++) {
    console.log(num + " x " + i + " = " + num * i);
  }
}

printTable(5); // prints table of 5
printTable(6); // prints table of 7

function printTable(Num) {
  for (let i = 1; i < 11; i++) {
    console.log(Num + "X" + i + "=" + Num * i);
  }
}
printTable(12);
printTable(11);
//jb arguments kai sare hon to humeiy itne para meters bnany pary gy, humy is sy pjny k iye rest  use krny pary gy agr... parameters k spce may lga dy to vo rest parameter bn jata hy
//rest parameter
function add(...v1) {
  console.log(v1);
}
add(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);
function sumAll(...nums) {
  let sum = 0;
  for (let n of nums) {
    sum += n;
  }
  console.log("Sum = " + sum);
}

sumAll(1, 13, 3, 4, 7, 8, 9, 10);
sumAll(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);
sumAll(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);

function findMax(...nums) {
  let max = nums[0];
  for (let n of nums) {
    if (n > max) {
      max = n;
    }
  }
  console.log("Largest = " + max);
}

findMax(5, 20, 3, 100, 42);

function findSmallest(...nums) {
  let Smallest = nums[0];
  for (let n of nums) {
    if (n < Smallest) {
      Smallest = n;
    }
  }
  console.log("samaLLest = " + Smallest);
}
findSmallest(5, 20, 5, 100, 42);
findSmallest(15, 2, 3, 10, 42);

function multiply(...nums) {
  let product = 1;
  for (let n of nums) {
    product *= n;
  }
  console.log("Product = " + product);
}

multiply(1, 2, 3, 4, 5);
multiply(5, 10, 2);

// early return pattern jaha sy aye ho wpis vhi bhej dena
function asdfg() {
  return 1234;
}
let val = asdfg();
console.log(val);
function multiplyByTwelve(num) {
  return num * 12;
}
let result = multiplyByTwelve(12);
console.log(result);

//gpt q
function checkPositive(num) {
  if (num <= 0) {
    return "Number is not positive"; // early return
  }
  return "Number is positive"; // only runs if condition above was false
}

console.log(checkPositive(12)); // Number is positive
console.log(checkPositive(0)); // Number is not positive

//q2
// function checkAge(age) {
//   if (age < 18) {
//     return "Not allowed";
//   }
//   return "Allowed";
// }

// console.log(checkAge(17));
// console.log(checkAge(21));

function checkAge(age) {
  if (age < 18) {
    return "not allowed";
  }
  return "allowed";
}
console.log(checkAge(21));
console.log(checkAge(12));

//q3
function evenOrOdd(num) {
  if (num % 2 === 0) {
    return "even";
  }
  return "odd";
}
console.log(evenOrOdd(12));
console.log(evenOrOdd(11));

//first class functions-> functions kovalue ki tarah treat kr sakty hai
function abcd(val) {
  val();
}
abcd(function () {
  console.log("this is a function passed as an argument");
});
//🧠 Higher-Order Functions (HOF)
// Functions that accept other functions or return functions.

//p q for notes
function createMultiplier(x) {
  return function (y) {
    return x * y;
  };
}
let double = createMultiplier(2);
console.log(double(111)); // 222
let triple = createMultiplier(3);
console.log(triple(111)); // 333

//pure vs impure function
//pure function/
//aisa function jo k bahir ki value ko na  badle
//aisa function jo k sirf apny parameters pr depend krta hy/
let a = 12;
function asd() {
  console.log("hello world");
}
asd();
//impure function
//aisa function jo k bahir ki value ko badal dy
function hui() {
  a++;
}
//closures function aik function jo return kry aikk or functin kocreturn honay wala hamesha use ho ga parents func k variables ko
function abc() {
  let a = 12;
  return function () {
    console.log(a);
  };
}
//lexical scoping kya hy
function outer() {
  let outerVr = "i am from outer";
  function inner() {
    let innerVr = "i am from inner";
    function innermost() {
      let innermostvr = "i am from innermost";
      console.log(outerVr);
      console.log(innerVr);
      console.log(innermostvr);
    }
    innermost();
  }
  inner();
}
outer();

// iife function
(function () {
  console.log("Hi uzair");
})();

//hoisting function declaration
hoist();
function hoist() {
  console.log("this is hoisting");
} //its working

// host();
// let host = function () {
//   console.log("this is hoisting");
// }; //its working not
//hoisting function expression
//practice question
//function convert in to arrow function
function name(a, b) {
  return a * b;
}
function asd(name) {
  //parameter  is name
  console.log(name);
}
asd("hello world"); //argument
//how much parameters and arguments can a function take
function many(a, b, c) {
  console.log(a, b, c);
}
many(1, 2);
//what will be the output
function sayHi(name = "Guest") {
  console.log("Hi " + name);
}
sayHi();
//what does the ... operators in parameter
function abc(a, ...val) {
  console.log(a, val);
}
abc(1, 2, 3, 4, 5, 6, 7, 8);
//use rst parameters to accept ant number of score and return the total.
function getScore(...scores) {
  console.log(scores);
}
getScore(2, 4, 5, 67, 8, 9);

//using array
function getNumber(...number) {
  let total = 0;
  number.forEach(function (val) {
    total = total + val;
  });
  return total;
}
console.log(getNumber(10, 1234, 123, 1234));
//fixed a function using early return
function chekAge(age) {
  if (age < 18) return "too young";
  return "Allowed";
}
console.log(chekAge(12));
//return value of function
function f() {
  return;
}
console.log(f());
//what does it mean when we say"function are first clss citizen
//can you ASSign a function to variable and then call how it
let c = function () {};
c();
//pas a function into a another function nd execute it inside
function abs(val) {
  val(); //higher order function
}
abs(function () {
  console.log("hahahhahaahahha");
});
//what is higher-order function?
//ans=> aisa function jo ai function accept kry function parameter k andar  explain it obove

//identify higher-order function
[1, 2, 3].map(function (x) {
  return x * 2;
});
//map is highr-order function

//pure vs impure function
//convert theabove function into pure funvction
let total = 0;
function adToTotal(num) {
  let newtotal = total;
  newtotal += num;
}
//waht is closue ? when is it cretaed?
function axd() {
  let val = 0;
  return function () {
    console.log(val);
  };
} ///this is closures
function outer() {
  let count = 0;
  return function () {
    count++;
    console.log(count); //the is  1
  };
}
const counter = outer();
counter();
counter(); //counter again start and this time is value is 2
//prctice takss

//write a BMi calculator
function BMi(height, weight) {
  return weight / (height * height);
}
console.log(BMi(69, 1.7).toFixed(2));
//q2
function checkBMI(height, weight) {
  let bmi = weight / (height * height);

  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Normal";
  if (bmi < 30) return "Overweight";
  return "Obese";
}

console.log(checkBMI(1.7, 69)); // Normal
console.log(checkBMI(1, 13)); // Underweight

// q2. Write a discount calculator (HOF style)
function discountCalculator(discount) {
  return function (price) {
    return price - price * (discount / 100);
  };
}
let discounter = discountCalculator(10); //10 value is discount
console.log(discounter(10));
//2nd
function discountAllowed(discount) {
  return function (price) {
    return price - price * (discount / 100);
  };
}
let Ten = discountAllowed(10);
let twenty = discountAllowed(20);
console.log(twenty(1000));
//example q3   are closures
function counting() {
  let count = 0;
  return function () {
    count++;
    return count;
  };
}
let w = counting();
console.log(w());
console.log(w());
console.log(w());
console.log(w());
console.log(w());

let x = counting();
console.log(x());
//. Create a pure function to add transform value
function doubl(val) {
  return val * 2;
}
console.log(doubl(125));
//Use IIFE to show to isolate value
(function () {
  const password = "secret password";
  console.log(password);
})();
