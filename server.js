const http = require("http");
const fs = require("fs");
const path = require("path");

const addStudent = require("./addstudents");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {

    // Home page
    if (req.method === "GET" && req.url === "/") {

        const filePath = path.join(__dirname, "home.html");

        fs.readFile(filePath, (err, data) => {

            if (err) {
                res.writeHead(500);
                res.end("Error loading home.html");
                return;
            }

            res.writeHead(200, {
                "Content-Type": "text/html"
            });

            res.end(data);
        });

        return;
    }


    // CSS file
    if (req.method === "GET" && req.url === "/style.css") {

        const filePath = path.join(__dirname, "style.css");

        fs.readFile(filePath, (err, data) => {

            if (err) {
                res.writeHead(404);
                res.end("CSS not found");
                return;
            }

            res.writeHead(200, {
                "Content-Type": "text/css"
            });

            res.end(data);
        });

        return;
    }


    // JavaScript file
    if (req.method === "GET" && req.url === "/script.js") {

        const filePath = path.join(__dirname, "script.js");

        fs.readFile(filePath, (err, data) => {

            if (err) {
                res.writeHead(404);
                res.end("JavaScript file not found");
                return;
            }

            res.writeHead(200, {
                "Content-Type": "application/javascript"
            });

            res.end(data);
        });

        return;
    }


    // Register student
    if (req.method === "POST" && req.url === "/register") {

        let body = "";

        req.on("data", chunk => {
            body += chunk.toString();
        });

        req.on("end", () => {

            const student = JSON.parse(body);

            // Send data to addstudents.js
            addStudent(student);

            res.writeHead(200, {
                "Content-Type": "application/json"
            });

            res.end(JSON.stringify({
                message: "Registration successful"
            }));
        });

        return;
    }


    // Page not found
    res.writeHead(404);
    res.end("Not Found");

});


server.listen(PORT, () => {
    console.log("Server running at http://localhost:3000");
});