// // function Square(n){
// //     return n*n;
// // }
// // function cube(n){
// //     return n*n*n;
// // }
// // function sumOfSomething(a,b,fn){
// //     const  val1 =fn(a);
// //     const  val2= fn(b);
// //     return val1+val2;
// // }
// // const  ans =sumOfSomething(2,3,square);
// // console.log(ans)





// //     function SoundarAsyncFunction(){
// //         let d  =  new Promise(function (resolve){
// //         setTimeout(function(){
// //     resolve ("hii there");
// //         }, 1000);
    
// //         });
// //         return  d ;
// //         }
// //     async function main(){
// //         let value = await SoundarAsyncFunction();
// //         console.log(value);
// //     }
// function soundrFunction (){
//     const  promise =  new promise((resolve,reject)=>{
//         setTimeout(()=>{
//             resolve("Async");
//         },2000)
//     });
// }
//  async function main(){
//     const value = await soundrFunction();
//     console.log(value);
   
// }
//  console.log("hello");
//  main();



//  console.log("welcome");
//  let  succces = true;
//  try{
//     if(succces){
//         console.log("Success!");
//     }
//  } catch(error){
//     console.error("Error occurred:", error);
//  }
//  const express = require('express');
//  const  app = express();
 

 
//  app.use(express.json());
//  app.get('/',(req,res)=>{
//     const username = req.body.username;
//     const password=  req.body.password;
//  })
//  try{
//     if(username=="soundar" && password=="12345"){
//         res.send("login successfull")
//     } 
//  }catch(error){
//     res.send("login failed")
//  }




//  const express = require('express');

// const app = express();

// app.use(express.json());

// app.get('/', (req, res) => {
//     res.send("Hello World");
// });

// app.post('/login', (req, res) => {

//     const username = req.body.username;
//     const password = req.body.password;

//     console.log(username, password);

//     try {

//         if (username === "soundar" && password === "12345") {

//             res.send("Login Successful");

//         } else {

//             res.send("Login Failed");

//         }

//     } catch (error) {

//         res.send("Error Occurred");

//     }

// });

// app.listen(3000, () => {
//     console.log("Server running on port 3000");
// });