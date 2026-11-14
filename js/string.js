// let str = "I am a cool string"
// let str2 = 'I am a cool string'
// let str3 = String ("I am a cool string")


// console.log(typeof str)
// console.log(typeof str2)
// console.log(typeof str3)


let str = 'I want cake'

console.log(str [0])
console.log(str [2])
console.log(str.charAt(0))

console.log('berry' < 'Copper')


let sentence = 'Always look on the bright side of life'

console.log(sentence.includes('look up'))
console.log(sentence.includes('look to', 8))


console.log(sentence.indexOf('b'))
console.log(sentence.slice(7))
console.log(sentence.split(5))
console.log(sentence.split('',4))


let tea = 'for quick access, place your favorites bar'
console.log(tea.normalize('NFC'))

// let yea = prompt('enter your name')
// console.log(yea.toUpperCase())

// let we = prompt('enter your name')
// console.log(we.toLowerCase())

let up = prompt('write a sentence')
function peakName(){
    console.log(up.trim())
}

peakName()

// normalize: function normalize()
