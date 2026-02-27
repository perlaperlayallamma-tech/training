// Parent class
class Animal {
  name: string;

  constructor(name: string) {
    this.name = name;
  }

  makeSound(): void {
    console.log("Animal makes a sound");
  }
}

// Child class
class Dog extends Animal {
  breed: string;

  constructor(name: string, breed: string) {
    super(name); // call parent constructor
    this.breed = breed;
  }

 
  makeSound(): void {
    console.log("Woof! Woof!");
  }
}


const animal = new Animal("Generic Animal");
const dog = new Dog("Buddy", "Labrador");


animal.makeSound();
dog.makeSound();


console.log("Dog Name:", dog.name);
console.log("Dog Breed:", dog.breed);
