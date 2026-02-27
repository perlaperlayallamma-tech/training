class Student {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

// Create an instance
const student1 = new Student("Yallamma", 22);

// Print values
console.log("Name:", student1.name);
console.log("Age:", student1.age);
