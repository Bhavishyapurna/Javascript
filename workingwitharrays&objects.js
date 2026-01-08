// let arr1=[1,2,3,4,5];
// console.log(arr1);

// let arr2=new Array(3,4,5,6,7,8);
// console.log(arr2);

// let arr1=[1,2,3,4,5];
// arr1.push(6);//to insert an element
// arr1.unshift(0); //to insert element at start
// arr1[1]=15;
// console.log(arr1);

// arr1.pop(); //to delete element at end
// arr1.shift(); //to delete element at start
// console.log(arr1);


let arr1=[1,2,3,4,5];
// arr1.forEach((num)=>{
//     console.log(num);
// })

let arr2=arr1.map((num)=>{
    return num*num;
});

let arr3=arr1.map((num)=>{
    return num*num*num;
})
console.log(arr3);
console.log(arr2);
console.log(arr1);