let userInfo = {
    first_name:"somu",
    last_name:"raj",
    height:189,
    age:29,
    flag:false
}
//!JSON.stringify() --> which helps us to convert javascript object to JSON Data
let JSONData = JSON.stringify(userInfo)
console.log(JSONData);
// console.log(typeof JSONData);
// console.log(JSONData.first_name);

//! JSON.parse()--> which helps us to convert JSON Data to javascript object

let ConvertedData = JSON.parse(JSONData)
console.log(ConvertedData);


