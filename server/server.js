// backend - Lab 12
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const courses = [
  { id: 1, code: "CS-301", title: "Web Engineering",
    creditHours: 3, instructor: "Ms. Bushra Waheed", seats: 40, semester: 5 },
  { id: 2, code: "CS-302", title: "Database Systems",
    creditHours: 4, instructor: "Dr. Sohail Imran Qureshi", seats: 35, semester: 4 },
  { id: 3, code: "CS-303", title: "Compiler Construction",
    creditHours: 3, instructor: "Dr. Usman Khan", seats: 30, semester: 7 },
  { id: 4, code: "CS-304", title: "Operating Systems",
    creditHours: 4, instructor: "Ms. Hira Siddiqui", seats: 32, semester: 5 },
  { id: 5, code: "CS-305", title: "Artificial Intelligence",
    creditHours: 3, instructor: "Dr. Omar Farooq", seats: 45, semester: 6 },
  { id: 6, code: "CS-306", title: "Software Engineering",
    creditHours: 3, instructor: "Mr. Adeel Raza", seats: 38, semester: 6 },
  // Two new courses
  { id: 7, code: "CS-307", title: "Computer Networks",
    creditHours: 4, instructor: "Dr. Kamran Ahmed", seats: 36, semester: 6 },
  { id: 8, code: "CS-308", title: "Information Security",
    creditHours: 3, instructor: "Ms. Sana Tariq", seats: 34, semester: 7 },
];

app.get("/api/courses", (req, res) => {
  res.json(courses);
});

app.get("/api/courses/:id", (req, res) => {
  const course = courses.find((c) => c.id === Number(req.params.id));

  if (!course) {
    return res.status(404).json({ error: "No such course" });
  }

  res.json(course);
});

// Student routes from students.js
app.use("/api/students", require("./students"));

app.listen(4000, () => {
  console.log("WOW MY API IS RUNNING !! AT http://localhost:4000");
});
