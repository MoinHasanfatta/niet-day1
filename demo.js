// String Literals
const myCollege = "NIET Noida"

// concat
console.log("I am studying in "+ myCollege)
// string Literals
console.log(`I study in ${myCollege}`)

// normal function
function add(a,b){
    return a + b
}

console.log(add(5,6))

// arrow function
const addMe=(x,y) => x + y
console.log(addMe(3,4))

// ternary operators
let speed = 52

let message = speed > 50 ? "Please Slow Down" : "You are driving safely"

console.log(message)

// destructuring objects
let person = {
    name : "Moin",
    age : 34,
    hobbies : ['cooking','coding','reading'],
    nationality : 'Indian',
    profession : 'Teacher'
}
const {name,age,profession} = person

console.log(age)
console.log(name)
console.log(person.hobbies)

// spread

const languages = ['cpp','java','kotlin','css']
console.log(languages)
const addedLan = [...languages,'python','.net']
console.log(addedLan)

// rest

const [first,second,third,...abc] = ['raj','tarun','madhu','amol','snehal','ravi','tina']
console.log(abc)

// map == iterate thru each individual item in an array

addedLan.map(lang=>{
    console.log(lang)
})

// slice : does not modify og array n splice : modifies og array
const veggies = ["potato","tomato","onion","greenpeas","cucumber","cauliflower"]
console.log(veggies)

const z = veggies.slice(1,4)
console.log(z)
console.log(veggies)
const x = veggies.splice(1,4)
console.log(x)
console.log(veggies)



