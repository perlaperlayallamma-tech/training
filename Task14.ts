class Student {
  readonly id: number;
  name: string;

  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
  }
}


const student = new Student(1, "Yallamma");


console.log("ID:", student.id);
console.log("Name:", student.name);

