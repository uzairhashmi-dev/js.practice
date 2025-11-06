// An array is like a row of boxes, where each box holds a value and has an index (0, 1, 2…).
// Arrays help you store multiple values in a single variable — numbers, strings, or even
// objects/functions.

// arr.push(5); // Add to end
// arr.pop(); // Remove last
// arr.shift(); // Remove first
// arr.unshift(0); // Add to start
// arr.splice(1, 2); // Remove 2 items starting at index 1
// arr.reverse(); // Reverse order

let marks = [1, 2, 3, 4, 55];
marks[0];
console.log(marks[2]);
//modify
let arr = [12, 15, 14, 13];
arr[0] = 15;
console.log(arr[0]);
//updated value 15
//array method
let ar = [1, 2, 3, 4, 5];
ar.push(234567);
console.log(ar); //mean add krna value
//pop matlab array sy aik value htana
let array = [1, 2, 3, 4, 5];
array.pop(); //agr pop use krna hai toh last value khtm ho jay gi
console.log(array);

// shift mean first value htana
let arrays = [1, 2, 3, 4, 5];
arrays.shift(); //agr shift use krna hai toh first value khtm ho jay g
console.log(arrays);

//unshift add a first to add anumber
let add = [1, 2, 3];
add.unshift(23452);
console.log(add); //add twelve

//splice
let change = [1, 2, 3, 4];
change.splice(1, 3);
console.log(change); //splice k matlab kitini or kha sy value khtm kkrni hai

//slice used
let fruits = ["banana", "apple", "mango", "strawbery"];
let newFruits = fruits.slice(0, 3);
console.log(newFruits); //jo print kro gy start sy ly kr jha tak prit kro gy us pehly tak show ho ga

//reverse array
let back = [1, 2, 3, 456, 67, 7, 88, 9];
back.reverse();
console.log(back); //reverse format

//sort array its work  it accept always a function
let sort = [49, 46, 97, 3, 232, 56, 43];
let sr = sort.sort(function (a, d) {
  return d - a;
});
console.log(sort);
//p q 2
let order = [2, 3, 4, 8, 1, 90];
let sd = order.sort(function (a, d) {
  return a - d;
});
console.log(order);

//forEach  very imp array
let everyone = [1, 234, 56, 78, 90];
everyone.forEach(function (val) {
  console.log(val);
});
//p a2
let added = [1, 234, 56, 78, 90];
added.forEach(function (val) {
  console.log(val + 10);
});

//map sirf tab use krna hai jab appko aik naya array bnana hai pichlay array k data k basis pr
//map dikhty hi sath man may aik blank array bna lo
let same = [1, 234, 56, 78, 90];
let newsame = same.map(function (val) {
  return 12; //agr vall may koi na value hoi to jitni value ho gi us ki jaga undefine show hoga
});
console.log(newsame);
//p q2
let sam = [1, 234, 60, 78, 90];
let newsam = same.map(function (val) {
  if (val > 60) return val;
});
console.log(newsam);

// filter array
let newFilter = [1, 2, 34, 5, 678, 9];
let answer = newFilter.filter(function (val) {
  if (val > 5) return true;
});
console.log(answer);
//reduce array
//to some all value and get one  value and this is reduce matlab singal value may ly k aoo
let r = [1, 2, 34, 56, 7, 88, 9];
let ans = r.reduce(function (accumulator, val) {
  return accumulator + val;
}, 0); //is a accumulator value at start
console.log(ans);
//find array
let va = [1, 2, 3, 4, 5, 6, 7, 8, 9, 9];
let newva = va.find(function (val) {
  return val === 9;
});
console.log(newva);
//pq 2 object find
let z = [
  { id: 1, key: 1 },
  { id: 2, key: 3 },
  { id: 3, key: 1 },
];
let newz = z.find(function (val) {
  return val.key === 1;
});
console.log(newz);

//some array
let any = [40, 50, 60, 70, 80, 90];
let choose = any.some(function (val) {
  return val > 85;
});
// every some k different ho ga sare pass or clear ho gy phir true dy
let orr = [1, 23, 4, 5, 6, 6, 9];
let orr2 = [1, 23, 4, 5, 6, 6, 9];
orr2.pop();
console.log(orr2);
///destructuring
let structure = [1, 23, 4, 5, 6, 7, 8];
let [a, b, , c] = structure;
console.log(a, b, c); //print ass 1,23,5
//spred operator
let as = [12, 3, 4, 5, 5, 6, 88];
let as2 = [...as]; //...is use spred operator
as2.pop(); // removes the last element (88) from as2
console.log(as2); // [12, 3, 4, 5, 5, 6]
console.log(as); // original array still same [12, 3, 4, 5, 5, 6, 88]

//practice questio with tutorial
//craete an rray in 3 fruits and prinnt as second friut
let friut = ["apple", "banana", "mango"];
console.log(friut[1]);
console.log(friut);
//p q 2
// craete its fist banana and seccond mango
let set = ["apple", "guava"];
set.push("mango");
set.unshift("banana");
console.log(set);
//p q3
// replce kivi and starbery above array
let st = ["apple", "guava"];
st.pop();
st.push("kivi");
console.log(st);
//p q4
//what is te difference between push() and unshift()
//pish is add add last nd unnshift ia add (first)

//p q5
//removing the lstitem to this array using method
let nmbr = [1, 2, 34, 5];
nmbr.pop();
console.log(nmbr);
// p q6
//insert "red"and "grey"at index 1 in arary
let color = ["brown", "blue"];
color.splice(1, 0, "red", "grey"); //splice ka matlab kha sy or kitny word htany hai or agr add kro gy toh vo add ho jay gy
console.log(color);
//p q7
//extract only the 3 middle element in array
let out = [1, 23, 4, 5, 6, 7, 8];
let newout = out.slice(3, 5); //slicemean kha sy lykrkha kha tak rakhna  hai
console.log(newout);
//p q8
//sort this array alphabaticaly and then reverseit
let name = ["ali", "ahmad", "amjad"];
name.sort().reverse(); //print ho gya pehly phir reverse
console.log(name);
//use .map() to sqare ech number
let mp = [1, 23, 4, 56, 2];
let newmp = mp.map(function (val) {
  return val * val;
});
console.log(newmp); //prrint as sqare
//use .filters() to keep number gretaer than 10
let use = [1, 23, 45, 67, 5];
let newuse = use.filter((val) => {
  //filter use true or false and print order value
  return val > 10;
});
console.log(newuse);
//use .reduce ans fo find some of this aray
let rdc = [1, 23, 4, 5, 6, 7, 8];
let newrdc = rdc.reduce(function (acc, val) {
  return acc + val;
}, 0);
console.log(newrdc);
//p q12
//use .find()to get first number less than 10
let fnd = [11, 2, 34, 6788, 9, 11];
let newfnd = fnd.find(function (val) {
  return val < 10;
});
console.log(newfnd); //mean sb sy choti value jo bhi ho gi 10 sy vo prit ho gi
//p q13
//use .some()and check any score below 35
let scr = [23, 45, 67, 89];
let newscr = scr.some(function (val) {
  return val < 34;
});
console.log(newscr); //mean k find krna atrue or false may k koi aisa student jo 33 marks sy kam hai
//p q14
//use . every to check all number as even
let evn = [, 2, 7, 4, 56];
let newevn = evn.every(function (val) {
  return val % 2 === 0;
});
console.log(newevn);
//p q15
//destructure to array get firstname and lastname
let fullname = ["uzair", "hashmi"];
let [firstname, lastname] = fullname;
console.log(firstname, lastname);
//p q16
//merge to arayy using spread opertor
let x = [45, 3, 67, 8];
let y = [12, 3, 67, 8];
let s = [...x, ...y];
console.log(s);
//pq2 gpt
let w = ["Ali", "Uzair"];
let e = ["Imran", "Murshad"];
let q = [...w, ...e];
console.log(q); // What will be the output?
//add "pakisatan"to array using spred operator
let countries = ["bng", "sl"];
countries = ["pakistan", ...countries];
console.log(countries);
//p q17
//clone rhis array (not a refffernce)
let not = [12, 4, 5, 6, 7, 9];
let not2 = [...not];
not2.push(34);
console.log(not2);
//common confusion
// splice vs slice
//map vs for each
//big blunder .sort 

