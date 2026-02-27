var Student = /** @class */ (function () {
    function Student(id, name) {
        this.id = id;
        this.name = name;
    }
    return Student;
}());
var student = new Student(1, "Yallamma");
console.log("ID:", student.id);
console.log("Name:", student.name);
