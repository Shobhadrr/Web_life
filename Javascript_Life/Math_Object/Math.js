//! Math_Object

//! Math.pi

// let Pi = Math.PI
// console.log(Pi); //3.141592653589793

//! Rounding values
//! 1. Math.Round

//^ value <.5 rounds down the value
//^ value >=.5 rounds up the value

// console.log(Math.round(10.2)); //10
// console.log(Math.round(10.5)); //11

//! 2. Math.floor: round on the values

// console.log(Math.floor(10.3)); //10
// console.log(Math.floor(10.99999999)); //10

//! 3. Math.ceil: round up the values

// console.log(Math.ceil(10.4));//11
// console.log(Math.ceil(10.00000004)); //11

//! 4. Math.trunc : it will cut of the decimal it just remove the decimal 
// console.log(Math.trunc(10.4));
// console.log(Math.trunc(10.00000004));

//! Min and max

//! 5 .Math.min : bascically it is helps to find  minimum valuesqawserfghio

// console.log(Math.min(1,2,3,4,5)); //1
// console.log(Math.min([1,2,3])); //NaN  in array dirctly not possible

//! 6 .Math.max : bascically it is helps to find  maximum values
//  console.log(Math.max(1,2,3,4,5)); //5
//  console.log(Math.max([1,2,3])); //NaN here also in array dirtl not possible

//! 7. Pow : Math.pow(base,exponent)
// console.log(Math.pow(2,3)); //8
// console.log(Math.pow(5,2)); //25

//! 8. sqrt:  Math.sqrt
// console.log(Math.sqrt(8));//2.8284271247461903
// console.log(Math.sqrt(16)); //4

//! 9 . Math.cbrt
// console.log(Math.cbrt(8));//2
// console.log(Math.cbrt(25));//2.924017738212866

//! 10 . Math.random(): it wil randomly genrate the values
//! 0-1
// console.log(Math.random()); //0.6149489052311807

// //! 0-10
// console.log(Math.random()*10); //8.910174228998002

// //! 1-10
// console.log(Math.random()*10+1); //4.812339421934745


// let min = 20
// let max = 50
// console.log(Math.floor(Math.random()*(max-min+1)+min));

//! 11. Math.abs()
console.log(Math.abs(-10));

