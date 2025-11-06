// if, else,  else if
//switch returns
//early return pattern
if (12 > 13) {
} else if (12 > 14) {
} else if (12 > 15) {
} else {
}
//switch
switch (1) {
  case 1:
    console.log("hello");
    break;
  case 2:
    console.log("hell");
    break;
  case 3:
    console.log("he");
    break;  
  default:
}

let fruit = "banana";
switch (fruit)
{
 case "banana":
 console.log("Yellow");
 break;
 case "apple":
 console.log("Red");
 break;
 default:
 console.log("Unknown");
}
// ⚠️ Common Confusions
// switch-case executes all cases after a match unless you break
// else if chain works top-down — order matters
// You can use truthy/falsy values directly in if

//practice questionpa
//early return pattern
//student frade cat gories
function getGrade(marks) {
  if (marks >= 90 && marks <= 99) return "A+";
  if (marks >= 80 && marks <= 89) return "A";
  if (marks >= 70 && marks <= 79) return "B";
  if (marks >= 60 && marks <= 69) return "C";
  if (marks >= 50 && marks <= 59) return "D";
  if (marks >= 0 && marks <= 32) return "fail";
  return "Invalid marks";
} 
console.log(getGrade(60));
//rock paper scissors logic
