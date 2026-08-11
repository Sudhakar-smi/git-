const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "students.json");

function addStudent(student) {

    let students = [];

    // Read existing students
    if (fs.existsSync(filePath)) {
        students = JSON.parse(
            fs.readFileSync(filePath, "utf8")
        );
    }

    // Add new student
    students.push(student);

    // Save updated students
    fs.writeFileSync(
        filePath,
        JSON.stringify(students, null, 2),
        "utf8"
    );

    console.log("Student added successfully!");
    console.log("Data saved in students.json");
}

module.exports = addStudent;