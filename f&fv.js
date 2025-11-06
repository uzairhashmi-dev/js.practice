let form = document.querySelector("#validator-form");
let email = document.querySelector("#email");
let password = document.querySelector("#password");
let emailMsg = document.querySelector("#email-msg");
let passwordMsg = document.querySelector("#password-msg");
let resultMsg = document.querySelector("#resultmsg");
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex =
    /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  let emailValid = emailRegex.test(email.value.trim());
  let passwordValid = passwordRegex.test(password.value.trim());

  // Show errors if invalid
  if (!emailValid) emailMsg.classList.remove("hidden");
  if (!passwordValid) passwordMsg.classList.remove("hidden");

  if (!emailValid || !passwordValid) {
    resultMsg.classList.remove("hidden");
  } else {
    resultMsg.classList.remove("hidden");
    resultMsg.textContent = "✅ All inputs are valid!";
    resultMsg.classList.remove("text-red-900");
    resultMsg.classList.add("text-green-500");
  }
});
//value vs text content
//inpu may jo bhi likha hai age us ki vaaluechaye to(.value )use hota hai
//kisi bhi tag ka text bahir nikalny k liye {text content}use hota hai

//next part is (timers and intervals)
setTimeout(function () {
  //   console.log("hello");
}, 5000); //console may 5sec kmbad show hoga
setInterval(function () {
  //   console.log("hello");
}, 5000); //console may he 5sec kbad dubara dubaara  show hoga
//cleartimeout or clear interval
let tm = setTimeout(function () {
  //   console.log("hello");
}, 5000);
clearTimeout(tm); //aisy hi clear interval use hot hao hai (setintervalPR)
let count = 10;
let interval = setInterval(function () {
  if (count >= 1) {
    count--;
    // console.log(count);
  } else clearInterval(interval);
}, 1000);
let counting = 0;
let intervals = setInterval(function () {
  if (counting <= 19) {
    counting++;
    // console.log(counting);
  } else {
    clearInterval(intervals);
  }
}, 1000);
//1,local storage=>
//apke browser k andar data store krna jp  browser band honay pr bhi delete nhi hoga
//  2,session storage =>
//  ye app ka data temporaliy store krta hai matlab k tab bnad dhova or data gya
// and cookies=>
//ye bhhi appka data store krny k liye use hota hy browser ki property may ave hota and ye cookies concept kama data ya light data k liye hota hai
// 1.localsorage
//data store kaisy karna   setitem
//data fetch kaisy krna    getitem
//remove kaisy krna        removeitem
//update kaisy krna        setitem  agr value ni hai tih rakh do agr hai to update kr deta hai
//clear karny k liye       clear to remove all data
localStorage.setItem("name", "hashmi");
localStorage.clear();
let fet = JSON.parse(localStorage.setItem("friend"));
// console.log(fet);
