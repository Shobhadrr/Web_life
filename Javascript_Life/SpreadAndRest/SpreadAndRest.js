//! Spread and Rest

//& (...)
let array = ['somu','rani','ramu','vinay']
let CoppiedArray = array
console.log("Before adding");
console.log(CoppiedArray);
console.log(array);
CoppiedArray.push('hello')
console.log("After adding");
console.log(CoppiedArray);
console.log(array);


//! Copying by using spread operator
// let array = ['somu','rani','ramu','vinay']
// let CoppiedArray = [...array]
// CoppiedArray.push('xyz')
// console.log(CoppiedArray);
// console.log(array);

//output
// [ 'somu', 'rani', 'ramu', 'vinay', 'xyz' ]
// [ 'somu', 'rani', 'ramu', 'vinay' ]

