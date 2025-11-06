//dom manipulation
// html sy element select krna
//text badalna
//html batalna
//css batalna
//attribute
//event listners

let a = document.querySelector("a");
a.setAttribute("href", "https://www.google.com");
let img = document.querySelector("img");
img.setAttribute(
  "src",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIM5HmmEptE1NYUNwocC5fHHs8YHDWUTbaWQ&s"
);
// console.log(img);
//dynamic dom manipulation
//what is create elements
let h1 = document.createElement("h1");
h1.textContent = "lerning the java script";
document.body.prepend(h1); //appent mean bad mat print krna //or prepend pehly  jha bhi chaho element rakh lo
h1.style.color = "red";
// h1.style.backgroundColor = "black";
h1.style.textTransform = "capitalize";
console.dir(h1);
//js sy css badalna

//practuce question : what is dom?how does it represent the html structure
//what is differnce between elements node ad text node
// {/* <P>lorem ipsum dolar sit</P> */(p) is element tage (text)is text part}element node ka ai child part ho skta hai jaisy <b>dolor</b>
//pq4
//inspect the follwing html inthe browser and identify each node
//what is difference between getElementById and queryselector
document.getElementById("h1"); //get element by id py ni lgaty
document.querySelector("#h1"); //query selector may id k liye hash use ho ga
//how to add title
let div = document.querySelector("div");
div.setAttribute("title", "some information");

//button removebt js
let btn = document.querySelector("button");
btn.removeAttribute("disabled");
//what does the create element()do?whats return?
let p = document.createElement("p");
console.log(p);
//task:craete a new list item<li>new task</li> and add it to end of <ul>
let ul = document.querySelector("ul");
let li = document.createElement("li");
li.textContent = "add new task";
ul.style.listStyleType = "none";
ul.style.color = "red";
ul.appendChild(li); //add last to append
console.log(li); // shows <li> element
console.log(li.textContent); // shows only its text
console.log(ul.innerHTML);
//create a new image elemnt with a place holder sourceand add it a tiop of div
let image = document.createElement("img");
image.setAttribute(
  "src",
  "https://images.unsplash.com/photo-1760625142154-0d899eacedb7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387"
);
document.querySelector(".text").prepend(image); //prepent is use add top of it
image.classList.add("placeholder"); //this clss is add for html for tophead
//select the first item in list and delete it for dom
let ul1 = document.querySelector(".city");
let li1 = document.querySelector(".city-name"); // ✅ no space between
ul1.removeChild(li1);
//set the font size of all <p> element to use 18 px using a style
let paragraph = document.querySelectorAll("p");
paragraph.forEach(function (elem) {
  elem.style.fontSize = "12px";
});
