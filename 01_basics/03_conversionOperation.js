let score="33";
// console.log(typeof score);
// console.log(typeof (score));

let valueInNumber=Number(score);
// console.log(valueInNumber);

//33=>number
//"33"=>number
//"33abc"=>NaN
//true=>1;flase=>0;
let isLoggedIn=1;
let booleanIsLoggedIn=Boolean(isLoggedIn);
// console.log(booleanIsLoggedIn);

//""=>false
//"abhishek"=>true;
let someNumber=33;
let string=String(someNumber);
// console.log(string);
// console.log(typeof string);

//***********************OPERATIONS***********************************//

console.log("1"+2+2);
console.log(1+2+"2");

//then basically if string comes first then it oly concatenate with the others
//if string is at last then it perform the operation and then concatenate with the strings

console.log(+true);//it gives 1 as the output.......don't use this type of shit

let a = 10;
let b = ++a;

console.log(a); // 11
console.log(b); // 11

let x = 10;
let y = a++;

console.log(x); // 11
console.log(y); // 10