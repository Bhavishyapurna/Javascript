































// var fun=()=>{
//     console.log(a);

// var a=45;

// var b=()=>{
//     console.log(a);
//     console.log(z);
// };
// let z=45;
// b();
// };

// let result =fun();
// console.log(result);


// function scope(){
//     if(true){
//         var x=45;
//         let y=10;
//         const z=15;
//     }
//     console.log(x);
//     console.log(y);
//     console.log(z);
// }
// scope();


// function example(){
//     var a=10;

//     function inner(){
//         var b=23;
//         console.log(a);
//         console.log(b);
//     }
//     inner();
//     console.log(b);
// }
// example();

// loops--------------------
// let arr=[1,2,3,4,5];
// for(let i in arr){
//     console.log(i);
// }

// write a function that can return or print if number is positive negetive or 0
// function myfun(n){
//     if(n==0){
//         console.log("zero");
//     }
//     else if(n>0){
//         console.log("postive");
//     }
//     else{
//         console.log("negative");
//     }
// }
// myfun(6);
// myfun(-1);
// myfun(0);

//wrte function to find the sum of all elements

// var arr=[1,2,3,4,5,6];
// function sum(arr){
//     let sum=0;
//     for(let i in arr){
//         sum+=arr[i];
//     }
//     console.log(sum);
// }
// sum(arr);

// function sum(arr){
//     return arr.reduce((acc,curr)=>acc+curr,0)
// }
// console.log(sum([1,2,3,4,5]));



//write a function to find max number n array
// var arr=[1,2,3,4,5];
// console.log(Math.max(arr));

// function max(arr){
//     return Math.max(...arr);
// }
// console.log(max([1,2,3,4,5]));

//take an object of college details and make shallow copy with new address
// var colleage={
//     name:"ATIAM",
//     address:{
//         city:"tekkali",
//         state:"AP"
//     },
//     code:00000
// }
// let obj={...colleage};
// obj.name="bharath";
// obj.address.state="UP";
// console.log(obj.address.state);
// console.log(obj.name);

//Write a functon that rturns another functon and call t,

// function outer{
//     let a=5;
//     function inner{
//         console.log(a+"hello");
//     }
//     inner();
// }
// outer();

const items = ["apple", "orange", "mango"];
for (let i = items.length - 1; i >= 0; i -= 1) {
  console.log(`${i}. ${items[i]}`);
}
