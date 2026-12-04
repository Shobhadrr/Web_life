//! Spread and Rest

//& (...)
// let array = ['somu','rani','ramu','vinay']
// let CoppiedArray = array
// console.log("Before adding");
// console.log(CoppiedArray);
// console.log(array);
// CoppiedArray.push('hello')
// console.log("After adding");
// console.log(CoppiedArray);
// console.log(array);


//! Copying by using spread operator
// let array = ['somu','rani','ramu','vinay']
// let CoppiedArray = [...array]
// CoppiedArray.push('xyz')
// console.log(CoppiedArray);
// console.log(array);

//output
// [ 'somu', 'rani', 'ramu', 'vinay', 'xyz' ]
// [ 'somu', 'rani', 'ramu', 'vinay' ]


//! combine multiple arrays

// let arr1 = ["rani","sonu"]
// let arr2 = ["raja","ramu"]
// let NewMergedArray = [...arr1,...arr2]
// console.log(NewMergedArray); //[ 'rani', 'sonu', 'raja', 'ramu' ]

//! updating array
// let arr1 = ["rani","sonu"]
// let updArray = [...arr1,'flag']
// console.log(updArray); //[ 'rani', 'sonu', 'flag' ]

//! min 
// let array = [1,2,3,4,5]
// console.log(Math.min(...array)); //1

//!max
// let array = [1,2,3,4,5]
// console.log(Math.max(...array)); //5

//! spread with using object
// let Info1 ={
//     name:"somu",
//     age:80,
// }
// let Info2 = {
//     name:"rani",
//     age:30,
// }
// let newObj = {...Info1,...Info2}
// console.log(newObj);

//{ name: 'rani', age: 30 } Info2 only display we sperad both that is not problem but thing is keyas are some like name and age so it will be overridden 


//! spread with using function

// function addition(a,b,c,d,e){
//     let result = a+b+c+d+e
//     console.log(result);
    
// }
// let marks = [20,50,80,90,68]
// // addition(marks[0],marks[1],marks[2],marks[3],marks[4]) //308
// addition(...marks) //308 instead of using index we call function spread it easy way compare to index 

// //! spread with string
// let str = 'Javascript'
// console.log(...str);  //J a v a s c r i p t
// console.log([...str]); 

// output[
//   'J', 'a', 'v', 'a',
//   's', 'c', 'r', 'i',
//   'p', 't'
// ]

//! Rest -->

// function addition(name, L_name,...marks){
//     // let result = a+b+c+d+e
//     // console.log(result);

//     console.log(name);
//     console.log(L_name);
//     console.log(marks);   
// }
// let marks = [20,50,80,90,60]
// // addition(...marks)

// // addition(10,20)
// // addition(10,20,30)
// // addition(10,20,30,80)

// addition("somu","NA",80,90,20) 

// output
// NA
// [ 80, 90, 20 ]

//! Destructure

// let array = [1,2,3,4,5885,3883,30]
// let [num1, num2,...others] = array
// console.log(...others); //3 4 5885 3883 30

//! Rest with using object
