//forEach

const Info = ["Eshan", "Rakib", "Tutul", "Shamim"];

Info.forEach(companyInfo);

function companyInfo(value, index, itself){
    // console.log(value + " " + index)
}


//array map

const number =[1,3,5,7,9];

let number2 = number.map(function(value){
    return value*3
})
// console.log(number2)
// console.log(number)



//flatMap

const myArr = [1, 2, 3, 4, 5, 6];
const newArr = myArr.flatMap((x) => x * 2); 

// console.log(myArr)
// console.log(newArr)



//filter
let myFilter = [1,2,3,4,5,6,7,8,9,10];

const fresh = myFilter.filter(filterfunc)

function filterfunc(value){
    return value <= 5;
}
console.log(myFilter)
console.log(fresh)