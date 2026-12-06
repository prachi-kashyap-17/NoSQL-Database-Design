// Q8: Update marks for a student using student_ID.
use StudentDB
db.student.updateOne(
  { student_ID: 1 },
  { $set: { marks: 95 } }
)
