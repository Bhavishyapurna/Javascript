//datatypes in javascript
//1,primitive datatypes== number ,strings,boolean,undefined,null and symbol.
//2.Non primitive datatypes == object,array and function.


//1.Number ==> It is used to represent both integer and floating point numbers.range of this number 
// is 2^53. if your number is greater than that you can use bigint.

//2.String ==> t is used to represent a sequence of characters . t is enclosed 
// in single quotes(''),double quotes("") or backticks(``)

//3.boolean ==> it is used to represent a logical value.It can have two values
//true or false.

//4.undefined ==> It is used to represent an undefined value.

//5.Null ==> It is used to represent an empty value.

//let studentname='swathi';
//  let studentage=20;
//  let studentIsMale =true;
//  let salary=5000.00;
//  let studentmarks=null;
//  let studentaddress;

//  console.log(studentname);
//  console.log(studentage);
//  console.log(studentIsMale);
//  console.log(salary);
//  console.log(studentmarks);
//  console.log(studentaddress);

// console.table({studentname,studentage,studentIsMale,salary,studentmarks,studentaddress});

// typeof function() in javascript ==>it is used to check the datatype of variable.

// console.log(typeof studentname);
// console.log(typeof studentage);
// console.log(typeof studentIsMale);
// console.log(typeof salary);
// console.log(typeof studentmarks);
// console.log(typeof studentaddress);

//non-primitive datatypes==>object,array and function.

// object==>it is used to represent a collection of key-value pairs.

// how to create Object

// let person={
//     name:"swathi",
//     age:20,
//     isMale:false,
//     salary:5000.00,
//     marks:500
// };
// console.log(person);
// console.log(typeof person);
// console.log(person.age);

// Array==> it is used to represent a collection of elements.

// let cars=["BMW","Audi","Mercedes","Toyota","Tata"];
// console.log(cars);

// function in javascript ==>it is used to perform a specific task.
// function in javascript is a block of code which can be executed multiple times.
//function is only execute when it is called or invoked. and function is used to avoid code duplication.

//how to creatge function......

function add(a,b){
    return a+b;
}
console.log(add(5,5));
console.log(add(89.96,58.0));
console.log(add(100,200));