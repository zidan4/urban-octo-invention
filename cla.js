class mine {
  constructor( name, age, occupation ) {
    this.name = name;
    this.age = age;
    this.occupation = occupation;
  }
}

const yours = class extends mine {
  constructor( name, age, occupation ) {
    super( name, age, occupation );
  }
}



const person = new mine( "John Doe", 30, "Software Engineer" )

console.log(person)

const person2 = new mine( "Jane Doe", 25, "Data Scientist" )

console.log(person2)