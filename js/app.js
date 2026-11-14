console.log("hello")

console.log(1 + 3)


window.alert("hello beautiful")


// document.getElementById("team")

console.log("hello i'm chinaza victoria a techie at tech4youth. My tract is software development.")

x = 7
console.log(7)



// let salary = 10000

let salary = parseInt(prompt("enter your salary"))
if (salary < 7000) {
    console.log(salary + 10000)
}
else (console.log(salary)
)


let eng = prompt("enter your Eng score")
let maths = prompt("enter your maths score")
let bio = prompt("enter your bio score")



let totalscore = eng + maths + bio
let avgscore = Math.round(totalscore / 3)

console.log(totalscore)
console.log(avgscore)


if (avgscore < 40) {
    console.log("F")
} else if (avgscore < 44) {
    console.log("E")
} else if (avgscore < 49) {
    console.log("D")
} else if (avgscore < 59) {
    console.log("C")
} else if (avgscore < 69) {
    console.log("B")
} else {
    console.log("A")
}


let stdName = prompt("Enter your name")
let examscore = prompt("Enter your score")

if (isNaN(examscore) || examscore < 0 || examscore > 100) {
    console.log("invaild score")

} else if (examscore > = 80){
    console.log(stdName + ", your grade is A , Excellent")
}
