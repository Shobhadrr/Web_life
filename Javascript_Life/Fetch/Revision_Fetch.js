//! by using Traditional way
// let data = fetch('https://fakestoreapi.com/products')
// .then((result)=>{
//     return result.json()
// })
// .then((finalData)=>{
//     console.log(finalData);
// })
// .catch((err)=>{
//     console.log(err);
    
// })

//! By using Modern approch
let data = fetch('https://fakestoreapi.com/products')
async function handlingfetch() {
    try{
        let result = await data
        let result1 =  await result.json()
        console.log(result1);     
    }
    catch(err){
        console.log(err);
    }
    
}
handlingfetch()

    