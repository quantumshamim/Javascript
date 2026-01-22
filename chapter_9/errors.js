//try catch finally

// try {
//     console.log("Hi my boy")
// } catch{
//     let result = Hablu(10,20);
//     console.log(result);
// } finally {
//     console.log("What's the problem");
// }



//throw 

function MyFun(){
    let x = document.getElementById("demo").value;
    let message = document.getElementById("pTag");

    try {
        if(x.trim() == "") throw "Input field is empty";
        else if (x<5) throw "Number is too low";

        else if(x>10) throw "Number is too high";

        else throw "Everything is okay";
    }
    catch(err){
        message.innerHTML = err;
    }
}
