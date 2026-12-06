// Q12: Replace the student document with rollNo 103.
use StudentDB
db.student.replaceOne(
  { rollNo: 103 },
  {
    rollNo: 103,
    name: "Prachi",
    department: "BCA",
    semester: 5,
    CGPA: 8.7
  }
)
