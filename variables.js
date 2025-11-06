"use strict";

//scope (global,block, function.)
var a = 12;
var a; //change value and name
let a = 123; //change only value
const a = 1234; //no change name and value

// scope(global s, block s,function s)
var a = 123; //global
{
  var b = 123; //block
}
function as() {
  if (true) {
    var c = 1;
  }
} //function
// reassignment and redeclaration(not aallowed let only var)
var c = 11;
c = 11;
var c = 345; //redeclaration allow at var

let a = 14;
c = 14; //reassighnment

// Temporal Dead Zone(Utna Area Jitna js Ko Pta To Hai k Variable Exist Krta To Haai Pr vo Value Ni De Skta app ko)
console.log(a);

//Hoisting Impact as Per Time
//hoisting gjb aikvariables ko jb js maybnaty hai toh vo variabls toh hiso mat toot jata hai  andus ka dclare part uoer chy jhta hai or initialize part nichy reh jata hai.
var a = 12;
var a;
undefined;
a = 12;
var nm = undefined;
console.log(nm);
nm = "harsh";
let a = 23;

const person = { name: "harsh" };
person.name = "sharma";
person ={};
