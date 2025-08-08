const students = [
  { name: 'Sakib',  roll: 1, marks: 85 },
  { name: 'Mehedi', roll: 2,  marks: 62 },
  { name: 'C',      roll: 5, marks: 59 },
  { name: 'D',      roll: 4, marks: 45 },
  { name: 'Rafi',   roll: 3, marks: 37 }
];
const getGrade = (marks) => {
  if (marks >= 80) return 'A+';
  if (marks >= 70) return 'A';
  if (marks >= 60) return 'A-';
  if (marks >= 50) return 'B';
  if (marks >= 40) return 'C';
  return 'Fail';
};
const studentsWithGrades = students.map(student => ({
  ...student,
  grade: getGrade(student.marks)
}));
const passedStudents = studentsWithGrades.filter(student => student.marks >= 40);

const highestScorer = studentsWithGrades.reduce((highest, current) =>
  current.marks > highest.marks ? current : highest
);
console.log('--- Student Grades ---');
studentsWithGrades.forEach(student => {
  console.log(`Name: ${student.name}, Roll: ${student.roll}, Marks: ${student.marks}, Grade: ${student.grade}`);
});
console.log('\n--- List of Passed Students ---');
passedStudents.forEach(student => console.log(`- ${student.name}`));
console.log('\n--- Highest Scorer ---');
if (highestScorer) {
  console.log(`Name: ${highestScorer.name}, Roll: ${highestScorer.roll}, Marks: ${highestScorer.marks}`);
}
