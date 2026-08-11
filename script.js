const form = document.getElementById("studentForm");

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const student = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        age: document.getElementById("age").value,
        course: document.getElementById("course").value,
        password: document.getElementById("password").value
    };
     // Jenkins automatic trigger testgit
    try {

        const response = await fetch("http://localhost:3000/register", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(student)
        });

        const result = await response.json();

        alert(result.message);

        form.reset();

    } catch (error) {

        alert("Server is not running!");
        console.log(error);
    }
});