var Student = /** @class */ (function () {
    function Student(name, age) {
        this.name = name;
        this.age = age;
    }
    return Student;
}());
// Create an instance
var student1 = new Student("Yallamma", 22);
// Print values
console.log("Name:", student1.name);
console.log("Age:", student1.age);
