// StudentList as an array of Student objects
var students = [
    { name: "Asha", marks: 85 },
    { name: "Ravi", marks: 78 },
    { name: "Meena", marks: 92 }
];
// Print name and marks of each student
students.forEach(function (student) {
    console.log("Name: ".concat(student.name, ", Marks: ").concat(student.marks));
});
