// function myFunc(a,b,c){
//     console.log(a,b,c);
// }
// myFunc(1,2,3);


//returning a value

function add(x,y){
    return x+y;
}

let result = add(5,9);
// console.log(result);


//hoisting

myFunc(1,2,3);

function myFunc(a,b,c){
    // console.log(a,b,c);
}


//functions are first class citizens

function get(p,q){
    return p+q;
}

let sum=get;
// console.log(sum(20,30));


//nested function

function shamim(m){
    function bristy(n){
        function israt(o){
            // console.log(m+n+o);
        }
        israt("Younger sister \n");
    }
    bristy("love \n");
}
shamim("the world \n");


//function as a parameter

function mult(r,s){
    return r*s;
}

let total = mult;

function count(r,s,fun){
    return fun(r,s)/2;
}

let final = count(3,4,total);
// console.log(final);


//anonymus function

(
    function(){
        // console.log("anonymus")
    }
)
()

//function expression
let y= function(c,d){return c/d}

// console.log(y(10,2))


//pass by value of primitives values

function hablu(g){
    g=g*g;
    return g;
}

let h=10;
let result1 = hablu(h)
console.log(result1)


//pass by value of reference values

let person ={
    name: "shamim",
    age: 20
}

function increase(obj){
    obj.age +=1;
}
increase(person);
console.log(person)



//recursion in function

function hello(number){
    if(number==0)
        return;
    console.log(number);
    hello(number-1);
}

hello(10);



//default parameter

function name(n="Shamim"){
    console.log(n)
}

name();
name("Bristy")