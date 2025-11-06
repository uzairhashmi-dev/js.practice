//data types

//premitives data type ( aisi saari values jin ko copy krny pr app ko rel copy mil jay)
//(string,number, boolean,null,undefined,symbol)
//string (' '  ""  ``)single double backticks
//number (12  12.3)
//boolean (true false)
//null (null)
//Symbol (unique immuteable value)

//reffrence data type (in ko copy krny pr real copy ni mily gi but app ko refference mily ga parent ka)
//(arrays,object,function)
//{} [] ()
let a = "harsh";
let b = a;

a = a + "hamza";
console.log(a);

//symbol
let u1 = Symbol("uid");
let u2 = Symbol("uid");

let object = {
  uid: 1,
  name: "ali",
  age: 12,
  email: "test@test.com",
};

let u3 = Symbol("uid");
object[u3] = "234";
let s = 9007199254740991n;

let z = [1, 2, 3, 4];
let y = z;
y.pop();

let x = {
  name: "harsh",
};
let w = x;
x.name = "ahsdf";
