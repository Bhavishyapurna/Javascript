// function greet(name,callback){
//     console.log(hello ${name});
//     callback();
// }
// function msg(){
//     console.log('welcome to aitam');
// }
// greet("swathi",msg);

// function calculate(a,b,callback){
//     const r=a+b;
//     callback(r);
// }

// function showresult(r){
//     console.log(result is $(r));
// }
// calculate(5,7,showresult);

// console.log("loading data...........");
// setTimeout(()=>{
//     console.log("data loaded.....after delay");

// }, 2000);
// console.log("process ended");

function step1(callback){
    console.log("Step 1 called");
    callback();
}

function step2(callback){
    console.log("Step 2 called");
    callback();
}

function step3(callback){
    console.log("Step 3 called");
    callback();
}

step1(()=>{
    step2(()=>{
        step3(()=>{
            console.log("All step completed");
        });
    });
});

