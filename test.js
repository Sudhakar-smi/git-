const fs = require("fs");

let passed = true;

console.log("===== Registration Testing =====");

// Read student data
const students = JSON.parse(
    fs.readFileSync(__dirname + "\\students.json", "utf8")
);

const student = students[students.length - 1];


// TC-01 Check home.html
if (fs.existsSync(__dirname + "\\home.html")) {
    console.log("TC-01 : home.html file exists");
} else {
    console.log("TC-01 : home.html file does not exist");
    passed = false;
}


// TC-02 Check style.css
if (fs.existsSync(__dirname + "\\style.css")) {
    console.log("TC-02 : style.css file exists");
} else {
    console.log("TC-02 : style.css file does not exist");
    passed = false;
}


// TC-03 Check script.js
if (fs.existsSync(__dirname + "\\script.js")) {
    console.log("TC-03 : script.js file exists");
} else {
    console.log("TC-03 : script.js file does not exist");
    passed = false;
}


// TC-04 Check students.json
if (fs.existsSync(__dirname + "\\students.json")) {
    console.log("TC-04 : students.json file exists");
} else {
    console.log("TC-04 : students.json file does not exist");
    passed = false;
}


// TC-05 Name Validation
if (student.name && student.name.trim() !== "") {
    console.log("TC-05 : Name Validation PASS");
} else {
    console.log("TC-05 : Name Validation FAIL");
    passed = false;
}


// TC-06 Email Validation
if (
    student.email &&
    student.email.trim() !== "" &&
    student.email.includes("@")
) {
    console.log("TC-06 : Email Validation PASS");
} else {
    console.log("TC-06 : Email Validation FAIL");
    passed = false;
}


// TC-07 Age Validation
if (student.age && Number(student.age) > 0) {
    console.log("TC-07 : Age Validation PASS");
} else {
    console.log("TC-07 : Age Validation FAIL");
    passed = false;
}


// TC-08 Course Validation
if (student.course && student.course.trim() !== "") {
    console.log("TC-08 : Course Validation PASS");
} else {
    console.log("TC-08 : Course Validation FAIL");
    passed = false;
}


// TC-09 Password Validation
if (student.password && student.password.length >= 6) {
    console.log("TC-09 : Password Validation PASS");
} else {
    console.log("TC-09 : Password Validation FAIL");
    passed = false;
}


// TC-10 Registration Validation
if (passed) {
    console.log("TC-10 : Registration SUCCESS");
    process.exit(0);
} else {
    console.log("TC-10 : Registration FAILED");
    process.exit(1);
}

// testing