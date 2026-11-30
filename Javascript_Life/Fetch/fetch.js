//! Handling Fetch method

//! Fetch usually lookoing like
// let data = 'fecth('',{
//     method:'POST'
// })

//!Handling the promise
//! By using traditional approch
// let data = fetch('https://api.github.com/users')
// // console.log(data);
// .then((result)=>{
//     return result.json()
// })
// .then((finalData)=>{
//     console.log(finalData);
    
// })
// .catch((err)=>{
//     console.log(err);
  
// })

//!By using modern approch async and await
// let data = fetch('https://api.github.com/users')
// async function handlingfetch() {
//     try{
//         let result = await (await data).json()  
//         console.log(result);     
//     }
//     catch(err){
//         console.log(err);        
//     }
// }
// handlingfetch()

//! another way
// let data = fetch('https://api.github.com/users')
// async function handlingfetch() {
//     try{
//         let result = await data
//         let result1=await result.json()
//         console.log(result1) ;   
//     }
//     catch(err){
//         console.log(err);        
//     }
// }
// handlingfetch()





