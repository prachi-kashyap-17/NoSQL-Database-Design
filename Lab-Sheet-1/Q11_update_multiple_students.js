// Q11: Change semester to 6 for students in the BCA department.
use StudentDB
db.student.updateMany(
  { department: "BCA" },
  { $set: { semester: 6 } }
)
