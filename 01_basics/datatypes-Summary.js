//primitive
//7 types->string,number,null,undefined,boolean,Symbol,BigInt;
//Non primitive->
//arrays,objects,function

const Id=Symbol('123');
const anotherId=Symbol('123');
console.log(Id===anotherId)
//-  typeof returns a string representing the type.
// - typeof null returns "object" (historical bug).
// - typeof [] returns "object".
// - typeof function returns "function".
// - typeof undefined returns "undefined".
// - typeof always returns as a string

// Primitive
console.log(typeof "Hello");       // string
console.log(typeof 100);           // number
console.log(typeof null);          // object
console.log(typeof undefined);     // undefined
console.log(typeof true);          // boolean
console.log(typeof Symbol("id"));  // symbol
console.log(typeof 123n);          // bigint

// Non-Primitive
console.log(typeof [1, 2, 3]);     // object
console.log(typeof {name: "Abhi"}); // object
console.log(typeof function(){});  // function