const express = require("express");
const router = express.Router();

const students = [
  { id: 1, name: "Ahmed Ali", rollNo: "CS-101", department: "Computer Science", semester: 7 },
  { id: 2, name: "Sajid Ali", rollNo: "CS-102", department: "Software Engineering", semester: 6 },
  { id: 3, name: "Ayesha Khan", rollNo: "CS-103", department: "Computer Science", semester: 5 },
  { id: 4, name: "Bilal Ahmed", rollNo: "CS-104", department: "Information Technology", semester: 4 },
  { id: 5, name: "Fatima Noor", rollNo: "CS-105", department: "Software Engineering", semester: 3 },
];

router.get("/", (req, res) => {
  res.json(students);
});

module.exports = router;
