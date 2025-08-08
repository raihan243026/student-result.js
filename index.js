// let students = [
//   { name: 'A', roll: 101, marks: 85 },
//   { name: 'B', roll: 102, marks: 72 },
//   { name: 'C', roll: 103, marks: 59 },
//   { name: 'D', roll: 104, marks: 45 },
//   { name: 'E', roll: 105, marks: 30 }
// ];

// for (let i = 0; i < students.length; i++) {
//       let student = students[i];
//   let grade;
//   if (student.marks >= 80) {
//     grade = 'A+';
//   } else if (student.marks >= 70 && student.marks <= 79) {
//     grade = 'A';
//   } else if (student.marks >= 60 && student.marks <= 69) {
//     grade = 'A-';
//   } else if (student.marks >= 50 && student.marks <= 59) {
//     grade = 'B';
//   } else if (student.marks >= 40 && student.marks <= 49) {
//     grade = 'C';
//   } else {
//     grade = 'Fail';
//   }
  
    //  console.log("Name: " + student.name);
    //  console.log("Roll: " + student.roll);
    //  console.log("Marks: " + student.marks);
    //  console.log("Grade: " + grade);
    //  console.log('------------------------');

// const students = [
//     { name: 'A', roll: 101, marks: 85, grade: 'A' },
//     { name: 'B', roll: 102, marks: 72, grade: 'A+'},
//     { name: 'C', roll: 103, marks: 59, grade: 'B' },
//     { name: 'D', roll: 104, marks: 45, grade: 'C' },
//     { name: 'E', roll: 105, marks: 30, grade: 'D' }
// ];

// console.table(students);

// console.table() ব্যবহার করে (যদি একাধিক শিক্ষার্থী থাকে)
// যদি আপনার কাছে শিক্ষার্থীদের একটি অ্যারে (Array) থাকে, 
// তাহলে console.table() ব্যবহার করে আপনি একটি সুন্দর টেবিল আকারে ডেটা প্রিন্ট করতে পারেন।
//  এটি ডেটা দেখার জন্য খুবই কার্যকরী।
// উদাহরণ:
// ধরা যাক, আপনার কাছে students নামে একটি অ্যারে আছে।

let students = [
  { name: 'A', roll: 101, marks: 85 },
  { name: 'B', roll: 102, marks: 72 },
  { name: 'C', roll: 103, marks: 59 },
  { name: 'D', roll: 104, marks: 45 },
  { name: 'E', roll: 105, marks: 30 }
];
// students.forEach(student => {
//   let grade;
//   if (student.marks >= 80) {
//     grade = 'A+';
//   } else if (student.marks >= 70 && student.marks <= 79) {
//     grade = 'A';
//   } else if (student.marks >= 60 && student.marks <= 69) {
//     grade = 'A-';
//   } else if (student.marks >= 50 && student.marks <= 59) {
//     grade = 'B';
//   } else if (student.marks >= 40 && student.marks <= 49) {
//     grade = 'C';
//   } else {
//     grade = 'Fail';
//   }
  
//   console.log(`Name: ${student.name}`);
//   console.log(`Roll: ${student.roll}`);
//   console.log(`Marks: ${student.marks}`);
//   console.log(`Grade: ${grade}`);
//   console.log('------------------------');
// });,

// This is a classic for loop that iterates through each element of the array.
for (let i = 0; i < students.length; i++) {
  // Get the current student object from the array.
  let student = students[i];
  let grade;
    // Determine the grade based on the marks of the student.
if (student.marks >= 80) {
    grade = 'A+';
  } else if (student.marks >= 70) {
    grade = 'A';
  } else if (student.marks >= 60) {
    grade = 'A-';
  } else if (student.marks >= 50) {
    grade = 'B';
  } else if (student.marks >= 40) {
    grade = 'C';
  } else {
    grade = 'Fail';
  }
    // Print the student's details and grade.
     // Directly add the new 'grade' property to the current student object in the array.
  student.grade = grade;
}

// Now the original 'students' array has been modified. We can display it.
console.table(students);


