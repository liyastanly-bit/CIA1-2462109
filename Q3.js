let student = '{"name":"Ravi","age":24}';

// Convert JSON string into JavaScript object
let obj = JSON.parse(student);

// Display student's name
console.log("Student Name:", obj.name);
// Display student's age
console.log("Student Age:", obj.age);