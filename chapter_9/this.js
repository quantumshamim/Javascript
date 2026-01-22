"use strict"

const person = {
  firstName: "John",
  lastName : "Doe",
  fullName : function() {
    return this.firstName + " " + this.lastName;
  }
};

console.log(person.fullName());


//global object

console.log(typeof this)



//function under global object
function sayHi(){
    console.log(typeof this);
}
sayHi()

