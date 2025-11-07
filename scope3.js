//scope hai k app apny created variables and function kha tak use kr saakty ho
//aik variable ko kha tak use krty hai ye is ka scope hai
//there are three scope
// (1)functional scope(2)global(3)block scope
//functional scope ->sirf function may usehoti hai
//global scope ->pore code ,au hi bhi use ho skti ha
//block scope-> {} curly brases may hi use ho sakti hai
//agr app kacode kisis bhi brases {} kanda r ni hai toh vo app ka code global scope hahi
let x = 10;
function greet() {
  console.log("Hello Uzair!");
} //yeh cosole tab show ho ga jb call kro gy
function add(a, b) {
  let sum = a + b;
  return sum;
}
console.log(add(5, 3));
function name() {
  let message = "hello";
  console.log(message);
}
name(); //show his console
//block scope
{
  let city = "karachi";
  console.log(city);
}
// console.log(city);this showsan error
// lexical scopping and dynamic scoping
//js - is lexical scoping k app kha pr physically pore tareky sy available ho depend krta ahai app kia acces pary  hi
function scope() {
  let a = 12;
  function scp() {
    console.log(a);
  }
  scp();
}
scope(); //this lexical scopping console show whis 12
//dynamic scopping
//thet do not exixt in js but only demo or is py ye depend ni ke=rta functionkha pr call hova
let z = 20;
function ab() {
  console.log(z);
}
function cd() {
  let z = 13;
  ab();
}
cd(); //print as 20 to console
//define=> closure function aisy function hoty jo kisi  function k andar return kry aik or function hoty hai is ko closure keht hai
// 2. how variable are preserve
function preserve() {
  let s = 90;
  return function () {
    console.log(s);
  }; //func khtm hony pr app ka func or variab;es khtm ho jaty, or jb bhi closure bnta hai app ka funor variable ka abck line bnaya jata ha or us ka nam hota [[environment]]
}
let fnc = preserve();
fnc(); //this is enabled for and not aperfectly for his
function countForMe() {
  let count = 0;
  return function () {
    count++;
    console.log(count);
  };
}
let func = countForMe(); //age simply acount for me ko call kry func print ho jata hai pora ka pora
func(); //1
func(); //2
func(); //3
let func2 = countForMe(); //this is ll is counter
func2(); //1
func2(); //2
func2(); //3
//whatt is encapsulation
//khuch jise hide kr len bs vhi use kry jin ki ap ko zarorat hoti hai  reltaed for his toclosures for obove  point
function clickLimiter() {
  click = 0; //this is private variable they do not use for outerof func
  return function () {
    if (click < 5) {
      click++;
      console.log(`clicked: ${click} times`);
    } else {
      console.error(`LIMIT EXCEED TRY,AFTER SOME TIME`);
    }
  };
}
let newClickLimiter = clickLimiter();
newClickLimiter();
newClickLimiter();
newClickLimiter();
newClickLimiter();
newClickLimiter();
newClickLimiter();
//pq for toester notification
const parent = document.querySelector(".parent");
const showBtn = document.getElementById("show-toast");
const toggleBtn = document.getElementById("toggle-theme");

// 🟢 Create toast
showBtn.addEventListener("click", () => {
  const toast = document.createElement("div");
  toast.textContent = "DOWNLOAD DONE!";
  toast.className =
    "px-4 py-2 bg-grey-200 text-black rounded-lg shadow-lg animate-bounce";
  parent.appendChild(toast);

  // auto remove after 3s
  setTimeout(() => toast.remove(), 3000);
});
//part 2 this  keyword
// console.log(this);global s cope mat this ki value window w hoti hai
// function ths() {
//   console.log(this);
// }
// ths();function may bhi ths widow hai
//method
let obj = {
  name: "ali",
  class: 4,
  sayName: function () {
    console.log(this.class);
  },
}; //is k andar arrow function se ni krty or na aik or function hoga
obj.sayName(); //method k andar this ki value obj hoti hai
//event handler
// document.querySelector(".h1").addEventListener("click", function () {
//   console.log((this.style.color = "red"));
// }); //jis py lisner lgtay hai vhi this hota hai

//class first letter always capital
class This {
  //   a = 122;//only this use for constructer inner
  constructor() {
    console.log("hello");
    this.a = 1234;
  }
}

// call aplly bind
let object = {
  name: "harsh",
  age: 23,
};
function aply() {
  console.log(this.name);
}
aply.call(object);

//object orientedt oops
//this constructor function to use with new
function CreateBiscuit(name, price, quantity, company, catagory) {
  this.name = name;
  this.price = price;
  this.quantity = quantity;
  this.company = company;
  this.catagory = catagory;
}
let biscuit1 = new CreateBiscuit("oreo", 20, 5, "cadbury", "chocolalte");
let biscuit2 = new CreateBiscuit("oreo", 20, 5, "cadbury", "chocolalte");
//humay seekhna hai factories bnana,matlab k app aik bar blue print do k har object kaisa dekhy ga or hum naye naye object k different bna paye gyyhi uper uepr sy kam hai oop may
function Createpencil(name, price, color, company) {
  this.name = name;
  this.price = price;
  this.color = color;
  this.company = company; //this ki value function may window hoti hai butt new use kro to ni aik blank objecy hota hai
  Createpencil.prototype.write = function (text) {
    let h1 = document.createElement("h1");
    h1.textContent = text;
    h1.style.color = this.color;
    document.body.append(h1);
  };
}
// Createpencil.prototype.name = "hp";//this is use for prototype for using share it foe extra value to add all nw
let pencil1 = new Createpencil("HP", 20, "grey", "hp"); //new mean blank object mean this is use for new
let pencil2 = new Createpencil("HP", 20, "red", "hp"); //new mean blank object mean this is use for new
