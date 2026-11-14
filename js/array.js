let nobleGas = ["He" ,"Ne" ,"Ar","Kr", "Xe", "Rn"];

nobleGas[4] ="Beans"

console.log( typeof nobleGas)

console.log(nobleGas)

console.log(nobleGas[0])


console.log(nobleGas.length)

let elements =[
    ["H", "Li", "Na"], ["Te", "Wa"], ["C", "Si"], ["Br", "Al"]
]

console.log(elements[0][1])

for (let i = 0; i < nobleGas.length; i++) {
    console.log(nobleGas[i]);
    
}


let alkail = ["Li", "a", "ju"]
let alkEarth = ["Li", "G", "Pu"]

let metals = (alkail + alkEarth)

console.log(metals)


// .concart join slice map include every filter reduce increase 


let animal = ["horse", "pig", "dog", "cat"]

console.log(animal.join("goat"))


let stdScore = [10, 20, 30]

let newScore = stdScore.map((item) =>{
    return item +10
})

console.log(newScore)


let nums = [10, 20, 30, 40, 50]

let res = nums.filter((num) => {
    return num > 20
})

console.log(res)
 
let staff = ["john", "faith", "joy", "gift", "gold"]

let newstaff = staff.filter((items) =>{
    return items.length > 3
})

console.log(newstaff)

// write a javascript program that will search for a word in a str msg
//if the word exit return in a variable 
//finally print the word in reverse

//write function that will return true/false
//if the string is a palindrome

//write a function to return an array of numbers between 1-500
//return odd and even numbers from the initial array

let word= prompt("enter a sentence")

let msg = "javascript is programming language"
let search = "javascript"

if (word.includes(search)) {
    let find = search

    console.log("word found:" , [find])
    
    let reWord = find.split("").reverse().join("")

    console.log("reversed word:", [reWord])
}else {
    console.log("word not found")
}




// function isPallindrome(str) {
//     let reversed =str.split("").reversed().join("")

//     return str === reversed;
// }

// console.log(isPallindrome("quick"))
// console.log(isPallindrome("fast"))
// console.log(isPallindrome("argue"))
