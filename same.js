const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

// Student Array (Temporary Database)
let students = [
    { id: 1, name: "Aniket", age: 20, course: "IT" },
    { id: 2, name: "Rahul", age: 21, course: "CSE" }
];

// CREATE Student
app.post("/students", (req, res) => {
    const student = req.body;
    students.push(student);

    res.status(201).json({
        message: "Student Added Successfully",
        student
    });
});

// READ All Students
app.get("/students", (req, res) => {
    res.json(students);
});

// READ Student by ID
app.get("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student Not Found"
        });
    }

    res.json(student);
});

// UPDATE Student
app.put("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const index = students.findIndex(s => s.id === id);


    students[index] = {
        ...students[index],
        ...req.body
    };

    res.json({
        message: "Student Updated Successfully",
        student: students[index]
    });
});

// DELETE Student
app.delete("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const index = students.findIndex(s => s.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Student Not Found"
        });
    }

    students.splice(index, 1);

    res.json({
        message: "Student Deleted Successfully"
    });
});

