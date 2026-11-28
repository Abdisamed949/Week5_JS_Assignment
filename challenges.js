
/* ==========================================
   Week 5 - Arrays & Objects
   ========================================== */


/* Task 1: Array Basics */

const fruits = ["apple", "banana", "orange"];

fruits.push("mango");

fruits.shift();

console.log(fruits);
console.log(fruits.length);


/* Task 2: forEach Loop */

const cities = ["Mogadishu", "Hargeisa", "Bosaso", "Garowe"];

cities.forEach(function(city, index) {
    console.log((index + 1) + ". " + city);
});


/* Task 3: Build an Object */

const student = {
    name: "Madoobe",
    age: 22,
    isEnrolled: true
};

console.log(student.name);

student.age = student.age + 1;

console.log(student);


/* Task 4: Array of Objects */

const students = [
    { name: "Fatuma", score: 92 },
    { name: "Asha", score: 68 },
    { name: "Khadija", score: 85 }
];

students.forEach(function(student) {
    console.log(student.name + " scored " + student.score);
});
