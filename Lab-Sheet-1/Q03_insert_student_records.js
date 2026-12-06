// Q3: Insert a BCA student record (example shown in the handwritten notes).
use StudentDB
db.student.insertOne({
  rollNo: 105,
  name: "Prachi",
  department: "BCA",
  semester: 5,
  CGPA: 9.15
})
