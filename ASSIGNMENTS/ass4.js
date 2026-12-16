const express = require("express");
const app = express();

app.use(express.json());

let students = [
    { id: 1, name: "Shivam", course: "B.Tech" },
    { id: 2, name: "Anant", course: "BCA" }
];

// GET - Display all students
app.get("/students", (req, res) => {
    res.json(students);
});

// POST - Add a new student
app.post("/students", (req, res) => {
    const newStudent = {
        id: students.length + 1,
        name: req.body.name,
        course: req.body.course
    };

    students.push(newStudent);
    res.status(201).json(newStudent);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
