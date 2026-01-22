//search,match

let text= "Please Forgive me, help for me"

// let result = text.search("for")
// let result = text.search(/for/i)
let result = text.match(/for/ig)
// console.log(result)


//replace
// let changed = text.replace("me","us")
let changed = text.replace(/me/ig,"us")
console.log(changed)