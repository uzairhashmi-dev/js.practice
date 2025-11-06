//event matlab action krny pr khuch hova
//event lisner ka matlab hai kjb app nykisi action ka reaction diya ho
let h1 = document.getElementById("heading");
h1.addEventListener("click", function () {
  h1.style.color = "red";
});
//select the pararaph first
//cahnge color  for double click
//part 1
// let p = document.querySelector("p");
// p.addEventListener("dblclick", function () {
//   p.style.color = "yellow";
// });//this is event lisner at removed end  this below to remove is syntax is change
// click event
let p = document.querySelector("p");
function dblclick() {
  p.style.color = "yellow";
}
p.addEventListener("dblclick", dblclick);
p.removeEventListener("dblclick", dblclick);
//input event
let inp = document.querySelector("input");
inp.addEventListener("input", function (dets) {
  if (dets.data !== null) {
    console.log(dets.data);
  }
});
// change event tab chalta hai jb app ka koi input selevt ho ja jata hai ya yexyarea may koi cahnge ho jay
let sel = document.querySelector("select");
let device = document.querySelector("#device");
sel.addEventListener("change", function (dets) {
  console.log(dets.target.value);
  device.textContent = `${dets.target.value} device selected`;
});
//click buton
let btn = document.querySelector("#btn");
let fileinp = document.querySelector("#fileinp");
btn.addEventListener("click", function () {
  fileinp.click();
});
fileinp.addEventListener("change", function (dets) {
  const file = dets.target.files[0];
  if (file) {
    btn.textContent = file.name;
  }
});
//stop reload function by click to submit
let form = document.querySelector(".form");
let input = document.querySelectorAll(".input");
form.addEventListener("submit", function (dets) {
  dets.preventDefault();
  // console.log(input[0].value, input[1].value, input[2].value, input[3].value);

  let card = document.createElement("div");
  card.classList.add("card");
  let profile = document.createElement("div");
  profile.classList.add("profile");
  // card.appendChild(profile);
  // console.log(card);
  let img = document.createElement("img");
  img.setAttribute("src", input[0].value);
  let h3 = document.createElement("h3");
  h3.textContent = input[1].value;
  let h5 = document.createElement("h5");
  h5.textContent = input[2].value;
  let p = document.createElement("p");
  p.textContent = input[3].value;
  profile.appendChild(img);
  card.appendChild(profile);
  card.appendChild(h3);
  card.appendChild(h5);
  card.appendChild(p);
  form.appendChild(card);
  input.forEach(function (inp) {
    if (inp.type !== "submit") {
      inp.value = "";
    }
  });
});
//div part
// let abcde = document.querySelector("#abcde");
// abcde.addEventListener("mouseover",function(){
//   abcde.style.backgroundColor="#abcd"
// })
// abcde.addEventListener("mouseout",function(){
//   abcde.style.backgroundColor="rgb(147, 143, 143)"
// })//how to use mousemove at below
// window.addEventListener("mousemove", function (dets) {
//   // console.log(dets.clientX, dets.clientY);
//   abcde.style.top = dets.clientY + "px";
//   abcde.style.left = dets.clientX + "px";
// });muse move js handlnd
//event publing
//jis py event ayega agr us  pr listner nhi hova toh hmaa event usky parents pr litner dhondhy ga or is ko aisy krty krty upr ko move kry  ga
let ul = document.querySelector("ul");
ul.addEventListener("click", function (dets) {
  dets.target.classList.toggle("lt");
});
// event capturing and publing
let a = document.querySelector(".a");
let b = document.querySelector(".b");
let c = document.querySelector(".c");
let butn = document.querySelector(".butn");
butn.addEventListener("click", function () {
  console.log("butn clicked");
});
c.addEventListener(
  "click",
  function () {
    console.log("c clicked");
  },
  true
);
b.addEventListener("click", function () {
  console.log("b clicked");
});
a.addEventListener(
  "click",
  function () {
    console.log("a clicked");
  },
  true //start capturing phase for this style//by deefult is bubling phase (or)or capturing phahse check the top to bottom
);
//practice question
//live character counter

let counter = document.querySelector(".counter");
let span = document.querySelector(".span");
let addBtn = document.querySelector(".add");

addBtn.addEventListener("click", function () {
  let text = counter.value; // get value from input
  span.textContent = text;  // show it in the span
  counter.value = "";       // optional: clear input after clck
});
//value mean k is may likha kiya hai input may (or)or agr lenght a jy to kitna likha hai 
