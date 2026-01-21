const person ={
    name: "Shamim",
    phone: "010010110",
    age: 23,
    gender: "Male"
}

let store = "";
for(let prop in person){
    store += prop + "\n";
}
console.log(store);

for(let prop in person){
    store += person[prop] + "\n";
}
console.log(store);