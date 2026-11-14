 const person = {
    username: "Naza",
    age: 40,
    friends: ["favour", "obi", "vivian"],
greet: function () {
        console.log("hello beauty")
    }
}

person.isAdmin = true

delete person.username

console.log(person)
console.log(person.username)
console.log(person.greet)

// const  = "smith

// let person2 = {
//     "first name" : "victoria",
//     age : 13,
//     [smith] : 'will'
    
// }

// console.log(person2["first name"])


let item = document.body //body
item = item.parentElement //html
item = item.firstElementChild //head
item = item.firstElementChild //meta utf-8
item.nextElementSibling //viewport meta

console.log (item)


let htag = document.getElementById('team')
htag.innerHTML = 'Hello world'

let div1 = document.querySelector(".div1")
div1.innerHTML = 'THIS DAY IS BLESSED'

// classwork

let btn = document.getElementById("btn")
btn.addEventListener("click", ()=>{
    document.body.style.backgroundColor = ("yellow")
})

let put = document.getElementById("put")
let Favour = document.getElementById("Favour")

put.addEventListener("input", ()=>{
    Favour.textContent = put.value 
})

let btn2 = document.getElementById("btn2")
btn2.addEventListener("click", () =>{
    alert("Welcome to Javascript Events")
})


const name = document.getElementById("fullname")
const email = document.getElementById("email")
const passWord = document.getElementById("password")
const phone = document.getElementById("number")



const form = document.getElementById("form")


