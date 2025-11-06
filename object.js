// 🧠 What is an Object?
// Objects in JavaScript are like real-world records – a collection of key-value pairs.
// They help us store structured data (like a student, a product, or a user profile)
let Obj = {
  name: "harsh", //name(key)harsh(vlue)
  age: 32,
  class: 12,
};
const user = {
  name: "uzair",
  address: {
    city: "pakistan",
    pin: 123456,
    location: {
      lat: 12.3,
      lng: 34.3,
    },
  },
};
user.address.location.lng; //this is nesting
// let { lat, lng }  //lat or lng ab variable bn gay hai is ko destructuring kehty hai

// looping  (for in) use abj
let Objct = {
  name: "harsh",
  age: 23,
  email: "test@test.com",
  address: "uk",
};
// for(let key in Object){
//     console.log(key,Object[key]);
// }
let student = {
  name: "Ali",
  class: 12,
  rollno: 2,
  subject: "Bio",
};

// Loop through all properties of 'student'
for (let key in student) {
  console.log(key, student[key]);
}

// Copy 'student' into a new object using spread operator
let student2 = { ...student };

// To print values from student2, you can do this:
for (let key in student2) {
  console.log(key, student2[key]);
}

delete student.subject;
for (let key in student) {
  console.log(key, student[key]);
}

let car = {
  brand: "toyota",
  model: "honda",
  color: "black",
};
for (const tool in car) {
  // if Object.hasOwn(object, tool)) continue;
  const element = car[tool];
  console.log(tool, element);
}
//nested object access
let person = {
  name: "uzair",
  subjects: {
    math: 77,
    english: 78,
    science: 95,
  },
};
//print science marks
console.log("science marks:", person.subjects.science);
//add new subject
person.subjects.computer = 90;
// Loop through all subjects
for (let subject in person.subjects) {
  console.log(subject, person.subjects[subject]);
}
//deep clone
let usr = {
  name: "harsh",
  age: 23,
  email: "test@test.com",
  address: {
    city: "bhopal",
  },
};
// let usr2 = { ...usr };
// usr2.address.city = "pakistan"; //this is only refference pass ho rha hai agr nested object k andar khuch bnao gy or baki bahirki value real hi rhi is liye is ko ko JSON MAY rakhy
let usr2 = JSON.parse(JSON.stringify(usr));
usr2.address.city = "pakistan";
console.log(usr, usr2);
//optional changing
let optional = {
  name: "harsh",
  age: 23,
  email: "test@test.com",
  address: {
    city: "bhopal",
  },
};
console.log(optional?.address?.city);
//compuetr properties
let role = "admin";
let computer = {
  name: "harsh",
  age: 23,
  email: "test@test.com",
  address: {
    city: "bhopal",
  },
  [role]: "uzair",
};
// for (let key in computer){
//   console.log(key,computer[key]);
//   }
console.log(computer);
//pq for object
//p q1
//create an object in a student name,age and isEnrolled
let pq1 = {
  name: "uzair",
  age: 12,
  isEnrolled: true, //this used for yes/no
};
//pq2
//can ana object key be anumber or boolean?try this
const pq2 = {
  true: "yes",
  42: "answer",
};
console.log(pq2.true);
//pq3
//acccess the value of (first-name)of this object
const pq3 = {
  "first-name": "uzair",
};
pq3["first-name"];
console.log(pq3["first-name"]);
//pq4
//given a dynamic key let key=age how will you access user[key]
let key = "age";
const pq4 = {
  age: 33,
};
console.log(pq4[key]);
// pq5
//from the object below,print the latitute
const locations = {
  city: "pakisatn",
  coordinates: {
    lat: 23.3,
    lng: 23,
  },
};
console.log(locations.coordinates.lng);
// pq6
//from the object beloow, print the latitute
const lctn = {
  city: "pakisatn",
  coordinates: {
    lat: 23.3,
    lng: 23,
  },
};
console.log(lctn?.coordinates?.lat);
//pq7
//destructure the city and lng from the locaation object above
let { city } = lctn;
let { lat } = lctn.coordinates;
console.log(city, lat);
// pq8
//destrucyure the variable "first-name"as a variable called firstname
const pq8 = {
  "first-name": "uzair",
};
let { "first-name": firstName } = pq8;
console.log(firstName);
// pq9
//use for-in to log ll key in this objec:
const course = {
  title: "javascript",
  duration: "4week",
};
for (let key in course) {
  console.log(key, course[key]);
}
//pq10
//use object.entries() to print es all key-value pairs as:
//  title: javascript
//   duration: 4week
const cours = {
  title: "javascript",
  duration: "4week",
};
Object.entries(cours).forEach(function (val) {
  console.log(val[0] + ":" + val[1]);
});
// pq2
const employee = {
  name: "uzair",
  age: 12,
  address: "efaida",
};
Object.entries(employee).forEach(function (val) {
  console.log(val[0] + ":" + val[1]);
});

const question = { info: { score: 90 } };
const clone = { ...question }; //refference pass
// clone.info.score = 12345;
console.log(question.info.score); //?
// print as 12345
//deep clone the question safely
let newq = JSON.parse(JSON.stringify(question));
newq.info.score = 123;
console.log(newq);
// console.log(question);

//pq12
//rewrite this safely optional chsnging
const persn = {};
// console.log(persn.profile.name);//error
console.log(persn?.profile?.name); //error
// pq13
//use a varible dynamically assign a property
const ky = "role";
let Objects = {
  name: "uzair",
  [ky]: "admin",
};
console.log(Objects);

