// Interface representing a student
interface Student {
  name: string;
  marks: number;
}

// StudentList as an array of Student objects
const students: Student[] = [
  { name: "Asha", marks: 85 },
  { name: "Ravi", marks: 78 },
  { name: "Meena", marks: 92 }
];

// Print name and marks of each student
students.forEach((student) => {
  console.log(`Name: ${student.name}, Marks: ${student.marks}`);
});
