// callback
// function greet(name,callback){
//     console.log("Hello " + name);
//     callback();
// }

// function sayBye() {
//     console.log("Good Bye");
// }
// greet("Gokul",sayBye);


//Promise using then
// const myPromise = new Promise((resolve,reject) => {
//     resolve("Data received successfully");
// });
// myPromise.then((result) => {
//     console.log(result);
// });


// Promise using error of catch
// const myPromise = new Promise((resolve, reject) => {
//     reject("Something went wrong");
// });
// myPromise.then((result) => {
//     console.log(result);
// })
// .catch((error) => {
//     console.log(error);
// });


//asyn
// async function greet() {
//     return "Hello Students"
// }
// greet().then((result) => {
//     console.log(result);
// });

// async function add() {
//     return 10 + 20;
// }
// add().then((result) => {
//     console.log(result);
// });

//async + await
// function getData() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve("Data received"); 
//         }, 2000);
//     });
// }

// async function displayData(){
//     console.log("Start");
//     const result = await getData();
//     console.log(result);
//     console.log("End");
// }
// displayData();

// async with try and catch
// function getData() {
//     return new Promise((resolve,reject) => {
//         reject("Unable to fetch data");
//     });
// }
// async function displayData() {
//     try {
//         const result = await getData();
//         console.log(result);
//     } catch(error) {
//         console.log("Error:",error);
//     }
// }
// displayData();

//Does await make javaScript sunchronous
async function first() {
    console.log("First Started");
    await new Promise((resolve))
    
}