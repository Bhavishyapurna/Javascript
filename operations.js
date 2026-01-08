// let a=10;
// console.log(a);

// let c=undefined;
// console.log(c);

// let b=null;
// console.log(b);

// console.log(undefined==null); //value undefined
// console.log(undefined===null); //we are checking for data type as well

// console.log(typeof undefined);
// console.log(typeof null);

// let x=5;
// let y="5";
// console.log(x==y);
// console.log(x===y);

//terenary operator
let age=18;
console.log(age>=18 ? "can vote" : "can't vote");

//prime
let n=3;
if(n%2==0){
    console.log("prime");
}
else{
    console.log("not prime");
}

//positive & negetive
let k=-7;
if(k>0){
    console.log("positive");
}
else{
    console.log("not positive");
}

//divisible by 5 or not
let a=37;
if(a%5==0){
    console.log("divisible");
}
else{
    console.log("not divisible");
}

//divisible by 3 or not
let b=36;
if(b%3==0){
    console.log("divisible");
}
else{
    console.log("not divisible");
}

//program
let u=20;
for(let i=3;i<=20;i++){
    if(i%5==0 && i%3==0){
        console.log("fizzbuzz");
    }
    else if(i%5==0 && i>=5){
        console.log("buzz");
    }
    else if( i%3==0){
        console.log("fizz");
    }
}