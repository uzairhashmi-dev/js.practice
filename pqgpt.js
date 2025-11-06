// arrays practice question gpt
//what is men by array?
//store multible values in one ane variable
//syntax
let frut = ["apple", "guava"];
console.log(frut);

// 2. access array element
//meaning:  use index number to starting from 0
let fruit = ["apple", "banana", "guava"];
console.log(fruit[1]);
//3.cahnge array velue
//update an element using index
let fruits = ["apple", "banana", "guava"];
fruits[2] = "mango";
console.log(fruits); //print a last mango
// 4️⃣ Add Value with push()
// Meaning: Adds an element at the end of the array.
let add = [1, 23, 4, 5];
add.push(23);
console.log(add);
// 5️⃣ Remove Last Value with pop()
// Meaning: Removes last element from the array.
let Remove = [1, 23, 4, 5];
Remove.pop();
console.log(Remove); //remove lalst alue
// 6️⃣ Add at Start with unshift()
// Meaning: Adds a new element at the beginning.
let adds = [1, 23, 4, 5];
adds.unshift(23);
console.log(adds); //23 add start for new element in array
// 7️⃣ Remove First with shift()
// Meaning: Removes first element.
let Removes = [1, 23, 4, 5];
Removes.shift();
console.log(Removes); //remove first element
//normal level question
// 8️⃣ Array Length
// Meaning: Find total number of elements.
// Syntax:
let fruites = [
  "apple",
  "banana",
  "guava",
  "apple",
  "banana",
  "guava",
  "apple",
  "banana",
  "guava",
];
console.log(fruites.length); //print as nine anas
// 9️⃣ Loop Through Array
// Meaning: Access all values using loop.
let arr = [1, 2, 3, 45, 67, 89, 9];
for (let i = 0; i < arr.length; i++) {
  console.log(arr[i]); //prit all value top to bootom
}
// 🔟 Use for...of Loop
// Meaning: Easier way to loop through values.
let Easier = ["apple", "banana", "mango"];
for (let fruit of fruits) {
  console.log(fruit);
}
// 1️⃣1️⃣ Check if Value Exists
// Meaning: Use includes() to test if item is inside.
let check = ["apple", "banana", "mango"];
console.log(check.includes("apple")); //p true
// 1️⃣2️⃣ Merge Two Arrays
// Meaning: Use spread operator to join arrays.
let a = [1, 23, 4];
let b = [2, 34, 56];
let c = [...a, ...b];
console.log(c);
// 1️⃣3️⃣ Convert to String
// Meaning: join() joins all values into one string.
let joins = [1, 23, 45, 6, 7];
console.log(joins.join(" - "));
// 1️⃣4️⃣ Find Index
// Meaning: Get position of a value using indexOf().
// Syntax:

let find = ["apple", "banana", "mango"];
console.log(find.indexOf("banana"));
// 🧠 Output → 1
//filter arraty
//Meaning: Create new array from items that pass a condition.
let number = [10, 20, 30, 40, 60];
let result = number.filter((num) => num > 25);
console.log(result);
// 1️⃣6️⃣ Map Array
// Meaning: Create a new array by modifying each value.
let numbers = [1, 23, 56, 7, 8, 8, 9, 9, 0];
let double = numbers.map((num) => num * 2);
console.log(double);
// 1️⃣7️⃣ Find First Match
// Meaning: Finds first value matching a condition.
let match = [12, 3, 4, 5, 6, 7, 8, 9];
let answer = match.find((num) => num < 9);
console.log(answer);
// 1️⃣8️⃣ Sort Array
// Meaning: Sorts elements alphabetically or numerically
let numb = [1, 23, 56, 7, 8, 8, 9, 9, 0];
numb.sort();
console.log(numb);
// 1️⃣9️⃣ Reverse Array
// Meaning: Reverses the order of elements
let back = [1, 23, 56, 7, 8, 8, 9, 9, 0];
back.reverse();
console.log(back);
// 2️⃣0️⃣ Reduce (Sum All)
// Meaning: Combine all array values into one result.
let array = [1, 2.3, 4, 5];
let total = array.reduce((sum, num) => sum + num, 0);
console.log(total);

//solve gpt question problem
let nmbers = [5, 12, 8, 20, 3, 25];
let filtered = nmbers.filter((num) => num > 10);
let doubled = filtered.map((num) => num * 2);
let answr = doubled.find((num) => num >= 50);
console.log(answr);
//pq2
let boys = ["Ali", "Imran", "Ravi"];
let girls = ["Ayesha", "Noor"];
// 👉 Tasks:
// 1️⃣ Merge both arrays using the spread operator
// 2️⃣ Reverse the merged array
// 3️⃣ Remove the last name using pop()
// 4️⃣ Print the final result
let output = [...boys, ...girls];
output.reverse();
output.pop();
console.log(output); //["Noor", "Ayesha", "Ravi", "Imran"]
// pq3
let practice = ["apple", "banana", "mango", "grape", "orange"];
// 👉 Tasks:
// 1️⃣ Remove the first fruit using shift()
// 2️⃣ Add a new fruit "kiwi" at the beginning using unshift()
// 3️⃣ Create a new array containing only the middle 3 fruits (using slice())
// 4️⃣ Print both arrays — original and new one
practice.shift();
practice.unshift("kivi");
console.log(practice);
let newpractice = practice.slice(1, 4);
console.log(newpractice);
// Original Array: ["kiwi", "banana", "mango", "grape", "orange"]
// New Array: ["banana", "mango", "grape"]
//pq4
let marks = [45, 82, 33, 90, 67, 29, 76];
// 👉 Tasks:
// 1️⃣ Filter only marks greater than or equal to 50
// 2️⃣ Multiply all filtered marks by 1.1 (to increase by 10%)
// 3️⃣ Sort the updated marks in ascending order
// 4️⃣ Print the final result
let newmarks = marks.filter((num) => num >= 50);
// console.log(newmarks);

let increased = newmarks.map((num) => (num * 1.1).toFixed(1));
// console.log(increased);

let finalResult = increased.sort((a, b) => a - b);
console.log(finalResult);
//[73.7, 83.6, 90.2, 99]

//function question for concept in gpt
//pq1
function personName() {
  console.log("uzair");
}
personName();
// pq2
// function and with parameter
function add2(a, b) {
  console.log(a + b);
}
add2(5, 3); // Output: 8
// pq3
// 🟢 3. Multiply two numbers and return result
// Meaning: return sends the value back to caller.
function Multiply(x, y) {
  return x * y;
}
console.log(Multiply(2, 5));
function Multiply1(x1, y1) {
  return x1 * y1;
}
console.log(Multiply1(5, 5));
// 🟢 4. Welcome message
// Meaning: Function without parameters.
function Welcome() {
  console.log("welcome to js");
}
Welcome();
// 🟢 5. Check even or odd
// Meaning: Conditional logic inside function
function checkNumber(num) {
  if (num % 2 === 0) {
    console.log("even number");
  } else {
    console.log("odd number");
  }
}
checkNumber(7);
function checkNumber1(num) {
  if (num % 2 === 0) {
    console.log("even no.");
  } else {
    console.log("odd no.");
  }
}
checkNumber1(8);
// 6. Function with name parameter
function greet(name) {
  console.log("Hello, " + name);
}
greet("Uzair");
function greet1(name) {
  console.log("hello," + name);
}
greet1("javascript");

// 🟢 7. Print 1 to 5 using loop Copy code
function printNumbers() {
  for (let i = 1; i <= 5; i++) {
    console.log(i);
  }
}
printNumbers();
function printNumbers1() {
  for (let i = 1; i <= 5; i++) {
    console.log("i love paksitan");
  }
}
printNumbers1();
//8.print al array elements
function showArrayElements(arr) {
  for (i = 0; i < arr.length; i++) {
    console.log(arr[i]);
  }
}
showArrayElements([
  "apples",
  "apples",
  "apples",
  "apples",
  "apples",
  "apples",
  "apples",
  "apples",
]);

// 🟡 9. Find largest of three numbers
function largest(a, s, d) {
  let max = a;
  if (s > max) max = s;
  if (d > max) max = d;
  return max;
}
console.log(largest(3, 1, 1));
function largest1(q, w, e) {
  let max = q;
  if (w > max) max = w;
  if (e > max) max = e;
  return max;
}
console.log(largest1(1, 1, 1.1));
// 10. Count vowels in a string
function CountVowels(str) {
  let count = 0;
  let vowels = "aeiouAEIOU";
  for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i])) {
      count++;
      console.log(str[i]);
    }
  }
  return count;
}
console.log(CountVowels("Alisha"));
// pq2
function checkNumber2(num) {
  let count = 0;
  let numbers = "123456";
  for (let i = 0; i < num.length; i++) {
    if (numbers.includes(num[i])) count++;
    console.log(i);
  }
  return count;
}
console.log(checkNumber2("56789"));
// 🟡 11. Square of a number
function sqare(num) {
  return num * num;
}
console.log(sqare(5));
// 🟡 12. isAdult function
function isAdult(age) {
  return age >= 18;
}
console.log(isAdult(18));
console.log(isAdult(17));
// 🟡 13. Sum from 1 to n
function sumToN(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}
console.log(sumToN(5));
// 🟡 14. Reverse a string
function ReverseString(str) {
  let reverse = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reverse += str[i];
  }
  return reverse;
}
console.log(ReverseString("alam"));
// swaprd mthod
let x = 10;
let y = 20;
let temp = x;
x = y;
y = temp;
console.log(x, y); //temporary varibles method
let x1 = 10;
let y1 = 20;
[x1, y1] = [y1, x1];
console.log(x1, y1); //destructuring
let x2 = 10;
let y2 = 20;
x2 = x2 + y2; //30
y2 = x2 - y2; //10
x2 = x2 - y2; //20
console.log(x2, y2); //arthmatic
let x3 = 10;
let y3 = 20;
x3 = x3 ^ y3;
y3 = x3 ^ y3;
x3 = x3 ^ y3;
console.log(x3, y3); //bitwise XOR
//loops practice questin gpt
// 1️⃣ Print "Uzair" 5 times
for (let i = 0; i < 6; i++) {
  console.log("uzair");
}
// 2️⃣ Print numbers from 1 to 10
for (let i = 1; i < 11; i++) {
  console.log(i);
}
// 3️⃣ Print even numbers between 1 and 20
for (let i = 2; i < 11; i += 2) {
  console.log(i);
}
// 4️⃣ Print odd numbers between 1 and 15
for (let i = 1; i < 16; i += 2) {
  console.log(i);
}
// 5️⃣ Print numbers from 10 to 1 (reverse)
for (let i = 10; i >= 1; i--) {
  console.log(i);
}
// 6️⃣ Find the sum of numbers from 1 to 10
let sum = 0;
for (let i = 1; i <= 10; i++) {
  sum += i;
}
console.log("sum =", sum);
// 7️⃣ Print multiplication table of 5
for (let i = 1; i < 11; i++) {
  console.log(`5 x ${i} = ${5 * i}`);
}
// 8️⃣ Print squares of numbers from 1 to 5
for (let i = 1; i < 6; i++) {
  console.log(i * i);
}
// 9️⃣ Print all elements of an array
let printInArray = [12, 34, 56, 78];
for (let i = 0; i < printInArray.length; i++) {
  console.log(printInArray[i]);
}
// 🔟 Count how many elements are in an array
let data = [1, 23, 4, 5, 6, 6, 7, 8, 89, 9, 9, 9];
count = 0;
for (let i = 0; i < data.length; i++) {
  count++;
}
console.log("total element =", count);
// 11️⃣ Print numbers divisible by 5 (1–50)
for (let i = 1; i < 51; i++) {
  if (i % 10 === 0) {
    console.log(i);
  }
}
// 12️⃣ Sum of even numbers from 1–20
let totals = 0;
for (let i = 2; i < 21; i += 2) {
  totals += i;
}
console.log("sum of even number=", totals);
// 13️⃣ Factorial of a number (5)
let fact = 1;
for (let i = 1; i <= 5; i++) {
  fact *= i;
}
console.log("Factorial of 5:", fact);
// 14️⃣ Reverse an arra
let nums = [1, 23, 45];
for (let i = nums.length - 1; i >= 0; i--) {
  console.log(nums[i]);
}
// 15️⃣ Print each character of a string
let name = "uzair";
for (let i = 0; i < name.length; i++) {
  console.log(name[i]);
}
// 16️⃣ Print all elements of a 2D array
let matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

for (let i = 0; i < matrix.length; i++) {
  for (let j = 0; j < matrix[i].length; j++) {
    console.log(matrix[i][j]);
  }
}
//pq2
let matris = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];
for (let i = 0; i < matris.length; i++) {
  console.log(matris[i]);
}
// 17️⃣ Find the largest number in an array
let num = [0, 0, 1, 90];
let max = num[0];
for (let i = 1; i < num.length; i++) {
  if (num[i] > max) {
    max = num[i];
  }
}
console.log("largest number=", max);
//pq2
let findNumberLargest = [10, 20];
let maximum = findNumberLargest[0];
for (let i = 1; i < findNumberLargest.length; i++) {
  if (findNumberLargest[i] > maximum) {
    maximum = findNumberLargest[i];
  }
}
console.log(maximum);
//pq3
let choose = [10, 80];
let larger = Math.max(...choose);
console.log("Largest number is:", larger);
// 18️⃣ Print array values greater than 10
let maks = [5, 12, 18, 7, 25];
for (let i = 0; i < maks.length; i++) {
  if (maks[i] > 10) {
    console.log(maks[i]);
  }
}
// 19️⃣ Skip number 3 using continue
for (let i = 1; i <= 7; i++) {
  if (i === 3) continue;
  console.log(i);
}
// 🔁 4 Other Loop Types (With Meaning + Example)
// 1️⃣ While Loop

// Meaning: Run code while condition is true.
// Syntax + Example
let e = 1;
while (e <= 5) {
  console.log(e);
  e++;
}
//variabls  question for practicefor gpt
let person = "uzair";
console.log(person);
var city = "okara";
console.log(city);
//block scopeand re-assighnable
let age = 18;
age = 21;
console.log(age);
//declare constant variabless
//meaning value canot change  once assighned
const country = "Pakistan";
console.log(country);
// 5️⃣ Multiple Variable Declaration
// Meaning: Declare several in one line.
let firstname = "uzair",
  lastname = "Hahsmi",
  work = "development";
console.log(firstname, lastname, work);
//   1️⃣0️⃣ String Concatenation
// Meaning: Combine strings with +.
let first = "Uzair";
let last = "Hashmi";
console.log(first + " " + last);
//pq2
let f = "Ali";
let l = "imran";
console.log(f + " " + l);
// 1️⃣1️⃣ Template Literals
// Meaning: Easier string formatting using backticks ``.
let naam = "Uzair";
let umar = 20;
console.log(`My name is ${naam} and i am ${umar} is years old`);
let life = 25;
let experience = 2;
let degree = "BS";
if ((age > 21 && experience >= 2) || degree === "BS") {
  console.log("Eligible for job");
} else {
  console.log("Not eligible");
}
//ternary operator question solved
let nm = 10;
let chek = num % 2 === 0 ? "Even" : "Odd";
console.log(chek); // Odd
