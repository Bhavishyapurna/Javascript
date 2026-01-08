//Loops in javascript ==> It is used to execute a block of code multiple times until 
//the condition is true.

//1.for loop
/*for(let i=0;i<5;i++)
{
    console.log(i);
}*/

//2.While loop
/*let j=0;
while(j<10)
{
    console.log(j);
    j++;
}*/

//3.do-while loop
// let k=11;
// do{
//     console.log(k);
//     k++;
// }
// while(k<10);

//for in loops(used for objects)
let college={
    name:"AITAM",
    address:"tekkali",
    students:166,
    status:"good"
}
// console.log(college.status);
// console.log(college.students);
for(let key in college){
    console.log(key,college[key])
}

//for of loop (we can use them to loop over string and array)

let arr=[1,2,3,4,5,6]
for(num of arr){
    console.log(num);
}
arr.forEach((num)=> {
    console.log(num);
});

