let say = "hi" //global scope

function sayHi(){
    let tell = "Message";  //function scope
}

{
    let sayhello = "message sent"; // block scope
}

console.log(say)
// console.log(sayhello)