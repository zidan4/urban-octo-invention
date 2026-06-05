const person = {}

person.name = "John Doe"
person.age = 30
person.occupation = "Software Engineer"

console.log(person)

const person2 = Object.create(person)

person2.name = "Jane Doe"
person2.age = 25
person2.occupation = "Data Scientist"

console.log(person2)