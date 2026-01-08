// async function greet(){
//     return "hello world";
// }
// //greet();
// greet().then(console.log);

// async function fetchData(){
//     let result=await Promise.resolve('Data Fetched');
//     console.log(result);
// }
// fetchData();

// async function fetchData(){
//     let result=await Promise.reject('Data Error');
//     console.log(result);
// }
// fetchData();

// function getUser(){
//     return new Promise((resolve)=>{
//         setTimeout(()=>resolve("user data"),2000);
//     });
// }

// async function displayUser(){
//     console.log("fetching the data please wait......");

//     let user=await getUser();
//     console.log(user);
//     console.log("data fetched successully");
// }
// displayUser();

// let delay=(ms)=>new Promise((resolve)=>setTimeout(resolve,ms));

// async function runTask(){
//     console.log("Task 1 started");
//     await delay(3000);
//     console.log("Task 1 completed");
//     console.log("Task 2 started");
//     await delay(2000);
//     console.log("Task 2 completed");
//     console.log("Task 3 started");
//     await delay(1000);
//     console.log("Task 3 completed");
// }
// runTask();

// const fetchUser=()=>new Promise((resolve)=>setTimeout(()=>resolve('user data'),5000));
// const fetchPost=()=>new Promise((resolve)=>setTimeout(()=>resolve('post data'),3000));

// async function fetchAllData(){
//     const[user,post]=await Promise.all([fetchUser(),fetchPost()]);
//     console.log(user,post);
// }
// fetchAllData();

// const p1=new Promise((resolve)=> setTimeout(()=>resolve("task 1 resolved"),1000)
//  );
//  const p2=new Promise((resolve)=> setTimeout(()=>resolve("task 2 resolved"),1000)
//  );
// async function fetchData() {
//     const user=await Promise.race([p1,p2]);
//     console.log(user);
// }
// fetchData();

// const delay=(ms)=>new Promise((resolve)=>setTimeout(resolve,ms));
// async function runTask() {
//     const tasks=[1000,2000,3000];

//     for(const time of tasks){
//         console.log(`waiting ${time/1000} seconds.....`);
//         await delay(time);
//         console.log("task done");
//     }  
// }
// runTask();

//handling a network request
// async function getUserData(){
//     try{
//         const response=await fetch("https://dummyjson.com/products/1");
//         const data=await  response.json();
//         console.log(data);
//     }
//     catch(error){
//         console.error(error);
//     }
// }
// getUserData();

// async function getUserData(){
//     try{
//         let response=await fetch("https://dummyjson.com/products/1");
//         const data=await response.json();
        
//         const {id,title,description,price,reviews:[{rating,comment}]}=data;
        
//         console.table([id,title,description,price,rating,comment]);
//     }
//     catch(error){
//         console.log(error);
//     }
// }
// getUserData();

// async function getUserData(){
//         try{
//             const response=await fetch("https://jsonplaceholder.typicode.com/todos/1");
//             const data=await  response.json();
//             console.log(data);
//         }
//         catch(error){
//             console.error(error);
//         }
//     }
//     getUserData();

    // async function getUserData(){
    //         try{
    //             let response=await fetch("https://jsonplaceholder.typicode.com/todos/1");
    //             const data=await response.json();
                
    //             console.log(data);
    //         }
    //         catch(error){
    //             console.log(error);
    //         }
    //     }
    //     getUserData();

        // async function getUserData(){
        //             try{
        //                 const response=await fetch("https://fake-json-api.mock.beeceptor.com/users");
        //                 const data=await  response.json();
        //                 console.log(data);
        //             }
        //             catch(error){
        //                 console.error(error);
        //             }
        //         }
        //         getUserData();

// async function fetchUsers(){
//     try{
//         const response=await fetch("https://fake-json-api.mock.beeceptor.com/users");
//         if(!response.ok){
//             throw new Error("failed to fetch data");
//         }
//         const data=await response.json();
//         console.log(data);
//         return data;
//     }
//     catch(error){
//         console.log(error);
//         throw error;
//     }
// }
// fetchUsers();

async function fetchNewApiTask() {
    try {
      const response = await fetch(
        "https://fake-json-api.mock.beeceptor.com/users"
      );
      const data = await response.json();
      let main = document.querySelector(".main");
      data.forEach((element) => {
        let { id, name, address, photo } = element;
        if (id == 2) {
          return;
        }
        console.log(photo);
        main.innerHTML += `<div
          style="
            width: 200px;
            height: 250px;
            background-color: rgba(0, 0, 0, 0.104);
            border-radius: 5px;
            flex-direction: row;
            display: flex;
            justify-content: start;
            align-items: center;
            flex-direction: column;
            overflow: hidden;
            margin:10px
          "
        >
          <img
            style="width: 200px; height: 150px"
            src="${photo}"
          />
          <h3>${name}</h3>
          <p>${address}</p>
        </div>`;
      });
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  }
  
  fetchNewApiTask();
    