const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
  .then(() => console.log("MongoDB Connected"));

// Student Model
const Student = mongoose.model("Student", {
    name: String,
    age: Number,
    branch: String
});

// POST - Add Student
app.post("/students", async (req, res) => {
    const student = await Student.create(req.body);
    res.json(student);
});

// GET - Display Students
app.get("/students", async (req, res) => {
    const students = await Student.find();
    res.json(students);
});

// DELETE - Delete Student
app.delete("/students/:id", async (req, res) => {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: "Student Deleted" });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});