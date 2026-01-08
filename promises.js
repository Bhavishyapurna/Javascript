




// const myPromise=new Promise((resolve,reject)=>{
//         let success=true;

//         if(success){
//             resolve("success");
//         }else{
//             reject("failed");
//         }
// });

// //consume the promise
// myPromise
// .then((message)=>{
//     console.log("success:",message)
// })
// .catch((error)=>{
//     console.log("error:",error);
// })
// .finally(()=>{
//     console.log("operation finished");
// });

//promise chaining

// function fetchData(){
//     return new Promise((resolve)=>{
//         setTimeout(()=> resolve("data fetched"),2000);
//         });
//     }
// fetchData()
// .then((data)=>{
//     console.log(data);
//     return "prosessing the data...";
// })
// .then((message)=>{
//     console.log(message);
//     return "Data prosessed successfully...";
// })
// .then(console.log)
// .catch(console.error);

//handling of error in promises..........

// const fetchData=()=>{
//     return new Promise((resolve,reject)=>{
//         setTimeout(() => reject("data fetched"),2000);
//     });
// }

// fetchData()
// .then((data)=>console.log(data))
// .catch((error)=>console.log(error))
// .finally(()=>console.log("operation finished"));

//promise all

// const promise1=Promise.resolve("task1 resolved");
// const promise2=new Promise((resolve)=>setTimeout(()=>resolve("task2 resolved"),2000));
// const promise3=Promise.resolve("task3 resolved");

// Promise.all([promise1,promise2,promise3])
// .then((result)=>console.log("all task has been:",result))
// .catch((error)=>console.error(error));
    
// Promise.allsettled

// const p1=Promise.resolve("task1 resolved");
// const p2=Promise.reject("task 2 rejected");

// Promise.allSettled([p1,p2])
// .then((result)=>console.log(result))
// .catch((error)=>console.error(error));

//task

// const p1=Promise.resolve("task1 resolved");
// const p2=Promise.reject("task2 rejected");
// const p3=new Promise((resolve)=>
//         setTimeout(()=>resolve("task3 resolved"),2000)
//     );
//     const p4=new Promise((reject)=>
//         setTimeout(()=>reject("task4 rejected"),2000)
//     );
// Promise.allSettled([p1,p2,p3,p4])

// .then((result)=>console.log(result))
// .catch((error)=>console.log(error));

// Promise.race

// const p1=new Promise((resolve)=> setTimeout(()=>resolve("task 1 resolved"),1000)
// );
// const p2=new Promise((resolve)=> setTimeout(()=>resolve("task 2 resolved"),1000)
// );
// Promise.race([p1,p2]).then(console.log).catch(console.error);

// const p1=Promise.resolve("task1 resolved");
// //const p2=Promise.resolve("task2 resolved");
// const p2=new Promise((resolve)=> setTimeout(()=>resolve("task 2 resolved"),1000)
//  );
// Promise.race([p1,p2]).then(console.log).catch(console.error);

//promise.any

const p1=Promise.reject("task 1 rejected");
const p2=Promise.resolve("task 2 resolved ");
const p3=Promise.reject("task 3 rejected");

Promise.any([p1,p2,p3]).then(console.log).catch(console.error);